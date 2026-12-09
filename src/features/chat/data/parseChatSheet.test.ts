import { describe, expect, it } from "vitest";
import { parseChatRows } from "./parseChatSheet";

const slugs = ["kem-a", "kem-b"];

describe("parseChatRows", () => {
  it("converts rows into topics", () => {
    const [topic] = parseChatRows(
      [
        {
          id: "t1",
          question: "Hỏi?",
          keywords: "a\nb",
          answer: "Đáp",
          productSlugs: "kem-a",
          cta: "Fanpage",
          featured: "TRUE",
        },
      ],
      slugs,
    );
    expect(topic).toEqual({
      id: "t1",
      question: "Hỏi?",
      keywords: ["a", "b"],
      answer: "Đáp",
      productSlugs: ["kem-a"],
      cta: "fanpage",
      featured: true,
    });
  });

  it("skips blank rows and reports every problem at once", () => {
    expect(
      parseChatRows([{ id: "", question: "", answer: "" }], slugs),
    ).toEqual([]);
    expect(() =>
      parseChatRows(
        [
          {
            id: "t1",
            question: "Hỏi",
            answer: "Đáp",
            productSlugs: "khong-co",
            cta: "email",
          },
          { id: "t1", question: "", answer: "Đáp" },
        ],
        slugs,
      ),
    ).toThrow(/khong-co[\s\S]*email[\s\S]*thiếu question[\s\S]*bị trùng/);
  });
});
