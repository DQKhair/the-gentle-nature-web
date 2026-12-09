import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { siteConfig } from "@/lib/site";
import { privacyPolicySections } from "../privacyPolicy";
import { PrivacyPolicy } from "./PrivacyPolicy";

afterEach(cleanup);

describe("PrivacyPolicy", () => {
  it("has one h1 and one heading per section", () => {
    render(<PrivacyPolicy />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(
      privacyPolicySections.length,
    );
  });

  it("links every Zalo account so customers can exercise their rights", () => {
    render(<PrivacyPolicy />);
    for (const { label } of siteConfig.zaloContacts)
      expect(screen.getByRole("link", { name: label })).toBeTruthy();
  });
});
