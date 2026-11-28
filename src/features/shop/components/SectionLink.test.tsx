import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SectionLink } from "./SectionLink";
import { VariantPicker } from "./VariantPicker";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

describe("SectionLink", () => {
  const renderLink = () =>
    render(
      <>
        <SectionLink href="/#products">Sản phẩm</SectionLink>
        <section id="products" />
      </>,
    );

  it("scrolls to the section on every click, also when the hash is already set", () => {
    const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
    renderLink();
    const link = screen.getByRole("link", { name: "Sản phẩm" });

    fireEvent.click(link);
    expect(window.location.hash).toBe("#products");
    fireEvent.click(link);
    expect(scroll).toHaveBeenCalledTimes(2);
  });

  it("leaves modified clicks to the browser", () => {
    const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
    renderLink();
    fireEvent.click(screen.getByRole("link", { name: "Sản phẩm" }), {
      ctrlKey: true,
    });
    expect(scroll).not.toHaveBeenCalled();
  });
});

describe("VariantPicker", () => {
  it("colors variants by tone and keeps the dark default without one", () => {
    render(
      <VariantPicker
        productId="p1"
        variants={[
          { id: "men", label: "Nam", tone: "blue" },
          { id: "women", label: "Nữ", tone: "pink" },
          { id: "small", label: "Nhỏ" },
        ]}
        selectedId="men"
        onChange={() => {}}
      />,
    );
    const toneOf = (label: string) =>
      screen.getByText(label).getAttribute("data-tone");
    expect(toneOf("Nam")).toBe("blue");
    expect(toneOf("Nữ")).toBe("pink");
    expect(toneOf("Nhỏ")).toBe("default");
  });
});
