import type { Product } from "../products";
import { Accordion, type AccordionItem } from "./Accordion";

const List = ({
  items,
  ordered = false,
}: {
  items: string[];
  ordered?: boolean;
}) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`space-y-1.5 pl-5 ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </Tag>
  );
};

/** Description, ingredients, usage and cautions. Sections with no data are left out. */
export function ProductDetails({ product }: { product: Product }) {
  const sections: (AccordionItem | false)[] = [
    {
      id: "description",
      title: "Mô tả sản phẩm",
      content: <p>{product.description}</p>,
    },
    product.ingredients.length > 0 && {
      id: "ingredients",
      title: "Thành phần",
      content: <List items={product.ingredients} />,
    },
    product.usage.length > 0 && {
      id: "usage",
      title: "Hướng dẫn sử dụng",
      content: <List items={product.usage} ordered />,
    },
    product.cautions.length > 0 && {
      id: "cautions",
      title: "Lưu ý và bảo quản",
      content: <List items={product.cautions} />,
    },
  ];
  const items = sections.filter((section): section is AccordionItem =>
    Boolean(section),
  );

  return (
    <section
      aria-label="Thông tin chi tiết"
      className="mx-auto max-w-3xl px-5 py-6"
    >
      <Accordion items={items} defaultOpenId="description" />
    </section>
  );
}
