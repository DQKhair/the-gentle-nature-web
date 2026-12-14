import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/script", () => ({
  default: ({ src, id }: { src?: string; id?: string }) => (
    <script data-src={src} data-id={id} />
  ),
}));

async function renderWithId(value: string | undefined) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", value);
  const { GoogleAnalytics } = await import("./GoogleAnalytics");
  return render(<GoogleAnalytics />);
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("GoogleAnalytics", () => {
  it("renders nothing while no measurement id is set", async () => {
    const { container } = await renderWithId(undefined);
    expect(container.firstChild).toBeNull();
  });

  it("ignores a value that is not a measurement id", async () => {
    const { container } = await renderWithId("G-1');alert(1);//");
    expect(container.firstChild).toBeNull();
  });

  it("loads the gtag script for a valid measurement id", async () => {
    const { container } = await renderWithId("G-ABC123XYZ9");
    expect(
      container.querySelector('[data-src$="gtag/js?id=G-ABC123XYZ9"]'),
    ).toBeTruthy();
  });
});
