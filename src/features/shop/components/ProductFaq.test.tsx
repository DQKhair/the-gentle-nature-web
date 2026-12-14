import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProductFaq } from "./ProductFaq";

afterEach(cleanup);

const faqs = [
  { question: "Dùng thế nào?", answer: "Thoa đều lên da." },
  { question: "Có mùi không?", answer: "Mùi nhẹ." },
];

describe("ProductFaq", () => {
  it("lists the questions under one h2 and shows an answer when opened", () => {
    render(<ProductFaq faqs={faqs} />);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: /Dùng thế nào/ }));
    expect(screen.getByText("Thoa đều lên da.")).toBeTruthy();
  });

  it("renders nothing without questions", () => {
    const { container } = render(<ProductFaq faqs={[]} />);
    expect(container.firstChild).toBeNull();
  });
});
