import { siteConfig } from "@/lib/site";
import { privacyPolicyIntro, privacyPolicySections } from "../privacyPolicy";
import { Breadcrumbs } from "./Breadcrumbs";
import { EmailLink } from "./EmailLink";
import { FacebookLink } from "./FacebookLink";
import { ZaloLink } from "./ZaloLink";

/** The privacy policy page content. The text lives in `privacyPolicy.ts`. */
export function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-3xl px-5 pt-6 pb-20">
      <Breadcrumbs
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Chính sách bảo mật" },
        ]}
      />
      <h1 className="font-display mt-6 text-3xl font-semibold text-ink md:text-4xl">
        Chính sách bảo mật
      </h1>
      <p className="mt-4 leading-relaxed text-muted">{privacyPolicyIntro}</p>

      {privacyPolicySections.map(({ title, paragraphs }) => (
        <section key={title} className="mt-8">
          <h2 className="text-xl font-semibold text-ink">{title}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {siteConfig.zaloContacts.map(({ phone, label }) => (
          <ZaloLink
            key={phone}
            phone={phone}
            label={label}
            className="bg-ink text-white"
          />
        ))}
        <EmailLink className="bg-brand text-white" />
        <FacebookLink
          variant="pill"
          className="min-h-11 bg-[#1877f2] text-white"
        />
      </div>
    </main>
  );
}
