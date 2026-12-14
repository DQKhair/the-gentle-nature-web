import { describe, expect, it } from "vitest";
import { categoryIds } from "../categories";
import {
  parseBenefits,
  parseFaqs,
  parseImages,
  parseProductRows,
  parseVariants,
  splitLines,
  type SheetRow,
} from "./parseProductSheet";

const row = (overrides: SheetRow = {}): SheetRow => ({
  id: "p1",
  slug: "dau-goi",
  name: "Dầu gội",
  category: "shampoo",
  price: "400000",
  size: "Chai 250ml",
  summary: "Tóm tắt",
  description: "Mô tả",
  ...overrides,
});

describe("cell helpers", () => {
  it("splits multi-line cells and drops empty lines", () => {
    expect(splitLines("a\r\n\n  b  \n")).toEqual(["a", "b"]);
    expect(splitLines()).toEqual([]);
  });

  it("splits benefits on the first colon only", () => {
    expect(parseBenefits("Sạch: da đầu: thoáng\nChỉ tiêu đề")).toEqual([
      { title: "Sạch", text: "da đầu: thoáng" },
      { title: "Chỉ tiêu đề", text: "" },
    ]);
  });
});

describe("parseImages", () => {
  it("reads one image per line with an optional alt after |", () => {
    expect(
      parseImages(
        "/images/a/01.webp\n/images/a/cert.webp | Phiếu công bố",
        "Dầu gội",
      ),
    ).toEqual([
      { src: "/images/a/01.webp", alt: "Dầu gội - ảnh 1" },
      { src: "/images/a/cert.webp", alt: "Phiếu công bố" },
    ]);
  });

  it("rejects images outside /images/ or with an unknown extension", () => {
    const rows = [
      row({
        images:
          "https://other.site/a.jpg\n/images/../secret.webp\n/images/a.gif",
      }),
    ];
    expect(() => parseProductRows(rows, categoryIds)).toThrow(
      /https:\/\/other\.site\/a\.jpg[\s\S]*secret[\s\S]*a\.gif/,
    );
  });
});

describe("parseVariants", () => {
  it("reads one variant per line as id | label", () => {
    expect(parseVariants("blue | Xanh dương | blue\nmen|Nam")).toEqual([
      { id: "blue", label: "Xanh dương", tone: "blue" },
      { id: "men", label: "Nam" },
    ]);
    expect(parseVariants()).toEqual([]);
  });

  it("gives products without variants an empty list", () => {
    const [product] = parseProductRows([row()], categoryIds);
    expect(product.variants).toEqual([]);
  });

  it("rejects variants without a label, with a bad id or listed twice", () => {
    const rows = [
      row({
        variants: "Xanh Dương\nblue | Xanh\nblue | Xanh 2\nred | Đỏ | red",
      }),
    ];
    let message = "";
    try {
      parseProductRows(rows, categoryIds);
    } catch (error) {
      message = (error as Error).message;
    }
    expect(message).toContain('biến thể "Xanh Dương"');
    expect(message).toContain('biến thể "blue" bị trùng');
    expect(message).toContain('màu "red"');
  });
});

describe("parseProductRows", () => {
  it("converts a valid row into a product", () => {
    const [product] = parseProductRows(
      [
        row({
          oldPrice: "500000",
          ingredients: "Bồ kết\nGừng",
          inStock: "FALSE",
          badge: " Mới ",
        }),
      ],
      categoryIds,
    );
    expect(product).toMatchObject({
      price: 400000,
      oldPrice: 500000,
      badge: "Mới",
      inStock: false,
    });
    expect(product.ingredients).toEqual(["Bồ kết", "Gừng"]);
    expect(product.usage).toEqual([]);
    expect("origin" in product).toBe(false);
  });

  it("treats an empty stock cell as in stock and skips blank rows", () => {
    const products = parseProductRows(
      [row(), { id: "", name: "" }],
      categoryIds,
    );
    expect(products).toHaveLength(1);
    expect(products[0].inStock).toBe(true);
  });

  it("reports every problem in one error", () => {
    const rows = [
      row({ slug: "Sai Slug", category: "tea", price: "-1" }),
      row({ id: "p1", slug: "dau-goi", name: "" }),
      row({ id: "p3", slug: "x", oldPrice: "100" }),
    ];
    let message = "";
    try {
      parseProductRows(rows, categoryIds);
    } catch (error) {
      message = (error as Error).message;
    }
    for (const expected of [
      'slug "Sai Slug"',
      'category "tea"',
      "price phải",
      'id "p1" bị trùng',
      "thiếu cột name",
      "oldPrice phải",
    ]) {
      expect(message).toContain(expected);
    }
  });
});

describe("parseFaqs", () => {
  it("reads one question per line, split at the first |", () => {
    expect(
      parseFaqs(
        "Dùng thế nào? | Thoa đều | rồi rửa sạch\nCó mùi không? | Mùi nhẹ",
      ),
    ).toEqual([
      { question: "Dùng thế nào?", answer: "Thoa đều | rồi rửa sạch" },
      { question: "Có mùi không?", answer: "Mùi nhẹ" },
    ]);
  });

  it("skips lines without an answer and returns an empty list for an empty cell", () => {
    expect(parseFaqs("Chỉ có câu hỏi")).toEqual([]);
    expect(parseFaqs()).toEqual([]);
  });

  it("reports a row whose question has no answer", () => {
    expect(() =>
      parseProductRows([row({ faqs: "Chỉ có câu hỏi" })], categoryIds),
    ).toThrow("faqs");
  });
});
