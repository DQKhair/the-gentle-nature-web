import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const FANPAGE = "https://www.facebook.com/tiemmoclanh";

async function renderWithFanpage(value: string | undefined) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_FACEBOOK_URL", value);
  const { FacebookLink } = await import("./FacebookLink");
  return render(
    <>
      <FacebookLink variant="icon" />
      <FacebookLink variant="pill" />
    </>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("FacebookLink", () => {
  it("renders nothing while the fanpage is not configured", async () => {
    const { container } = await renderWithFanpage(undefined);
    expect(container.innerHTML).toBe("");
  });

  it("ignores links that are not https", async () => {
    const { container } = await renderWithFanpage("javascript:alert(1)");
    expect(container.innerHTML).toBe("");
  });

  it("opens the fanpage in a new tab with safe rel attributes", async () => {
    await renderWithFanpage(FANPAGE);
    const icon = screen.getByRole("link", { name: /Fanpage Facebook/ });
    const pill = screen.getByRole("link", { name: "Theo dõi Fanpage" });
    for (const link of [icon, pill]) {
      expect(link.getAttribute("href")).toBe(FANPAGE);
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }
  });
});
