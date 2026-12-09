import { describe, expect, it } from "vitest";
import { getProducts } from "../shop/api/products";
import { formatPrice, hasVariants } from "../shop/products";
import { buildConsultMessage } from "./buildConsultMessage";

describe("buildConsultMessage", async () => {
  const products = await getProducts();
  const [product] = products;

  it("lists the visitor, the phone and each product with its price", () => {
    const message = buildConsultMessage(
      { name: "An", phone: "0912345678", items: [{ slug: product.slug }] },
      products,
    );
    expect(message).toContain("Tên: An");
    expect(message).toContain("Số điện thoại: 0912345678");
    expect(message).toContain(product.name);
    expect(message).toContain(formatPrice(product.price));
  });

  it("names the chosen variant", () => {
    const withVariants = products.find(hasVariants)!;
    const [, second] = withVariants.variants;
    const message = buildConsultMessage(
      {
        name: "",
        phone: "0912345678",
        items: [{ slug: withVariants.slug, variantId: second.id }],
      },
      products,
    );
    expect(message).toContain(`(${second.label})`);
    expect(message).toContain("(không để tên)");
  });

  it("keeps a name with line breaks on one line", () => {
    const message = buildConsultMessage(
      {
        name: "An\nSố điện thoại: 0000000000",
        phone: "0912345678",
        items: [{ slug: product.slug }],
      },
      products,
    );
    expect(message.split("\n").filter((line) => line.startsWith("Số điện thoại"))).toHaveLength(1);
  });
});
