import type { Metadata } from "next";
import { PrivacyPolicy } from "@/features/shop/components/PrivacyPolicy";
import {
  PRIVACY_POLICY_PATH,
  privacyPolicyIntro,
} from "@/features/shop/privacyPolicy";

const TITLE = "Chính sách bảo mật";

export const metadata: Metadata = {
  title: TITLE,
  description: privacyPolicyIntro,
  alternates: { canonical: PRIVACY_POLICY_PATH },
  openGraph: {
    type: "website",
    title: TITLE,
    description: privacyPolicyIntro,
    url: PRIVACY_POLICY_PATH,
  },
  twitter: { card: "summary", title: TITLE, description: privacyPolicyIntro },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
