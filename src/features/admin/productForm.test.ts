import { describe, expect, it } from "vitest";
import { fixtureProducts } from "@/test/fixtures";
import { parseChatTopicForm } from "./chatTopicForm";
import { moveImageId } from "./moveImageId";
import { parseProductForm, toProductFormValues } from "./productForm";
import type { AdminProduct } from "./types";

const toFormData = (fields: Record<string, string | string[]>) => {
  const formData = new FormData();
  for (const [name, value] of Object.entries(fields))
    for (const item of [value].flat()) formData.append(name, item);
  return formData;
};

const baseFields = {
  name: "Dầu gội Hoa Vương 250ml",
  slug: "",
  category: "shampoo",
  price: "189.000",
  oldPrice: "",
  size: "Chai 250ml",
  summary: "Tóm tắt",
  description: "Mô tả",
  benefits: "Làm sạch: Cuốn trôi bụi bẩn\nTóc mềm",
  ingredients: "Bồ kết\n\n  Gừng  ",
  variants: "men | Nam | blue\nwomen | Nữ\nkids | Trẻ em | purple",
  inStock: "on",
  sortOrder: "10",
};

describe("parseProductForm", () => {
  it("turns the text fields into the API payload", () => {
    const result = parseProductForm(toFormData(baseFields));
    if (!("payload" in result)) throw new Error(result.error);
    expect(result.payload).toMatchObject({
      slug: "dau-goi-hoa-vuong-250ml",
      price: 189000,
      oldPrice: null,
      benefits: [
        { title: "Làm sạch", text: "Cuốn trôi bụi bẩn" },
        { title: "Tóc mềm", text: "" },
      ],
      ingredients: ["Bồ kết", "Gừng"],
      variants: [
        { id: "men", label: "Nam", tone: "blue" },
        { id: "women", label: "Nữ" },
        { id: "kids", label: "Trẻ em" },
      ],
      inStock: true,
      sortOrder: 10,
    });
  });

  it("reads an unticked checkbox as out of stock", () => {
    const result = parseProductForm(toFormData({ ...baseFields, inStock: "" }));
    expect("payload" in result && result.payload.inStock).toBe(false);
  });

  it.each([
    ["no price", { price: "" }],
    ["a price that is not a number", { price: "abc" }],
    ["an old price below the price", { oldPrice: "100000" }],
    ["a negative order", { sortOrder: "-1" }],
  ])("explains %s", (_label, change) => {
    expect(parseProductForm(toFormData({ ...baseFields, ...change }))).toHaveProperty("error");
  });

  it("round-trips a stored product through the form", () => {
    const stored = {
      ...fixtureProducts.find((product) => product.variants.length > 0)!,
      images: [],
      sortOrder: 20,
      createdAt: "",
      updatedAt: "",
      deletedAt: null,
    } as AdminProduct;
    const values = toProductFormValues(stored);
    const result = parseProductForm(
      toFormData({ ...values, inStock: values.inStock ? "on" : "" }),
    );
    if (!("payload" in result)) throw new Error(result.error);
    expect(result.payload.variants).toEqual(stored.variants);
    expect(result.payload.benefits).toEqual(stored.benefits);
    expect(result.payload.price).toBe(stored.price);
  });
});

describe("parseChatTopicForm", () => {
  it("reads the chosen products, the call to action and a generated id", () => {
    const result = parseChatTopicForm(
      toFormData({
        id: "",
        question: "Phí vận chuyển bao nhiêu?",
        keywords: "ship\nvận chuyển",
        answer: "Miễn phí từ {{freeShippingThreshold}}.",
        productSlugs: ["a", "b"],
        cta: "zalo",
        sortOrder: "",
      }),
    );
    if (!("payload" in result)) throw new Error(result.error);
    expect(result.id).toBe("phi-van-chuyen-bao-nhieu");
    expect(result.payload).toMatchObject({
      keywords: ["ship", "vận chuyển"],
      productSlugs: ["a", "b"],
      cta: "zalo",
      featured: false,
      sortOrder: 0,
    });
  });

  it("drops an unknown call to action", () => {
    const result = parseChatTopicForm(toFormData({ question: "Q", answer: "A", cta: "sms" }));
    expect("payload" in result && result.payload.cta).toBeNull();
  });
});

describe("moveImageId", () => {
  it("moves an image one place earlier or later", () => {
    expect(moveImageId(["a", "b", "c"], 1, -1)).toBe("b,a,c");
    expect(moveImageId(["a", "b", "c"], 1, 1)).toBe("a,c,b");
  });
});
