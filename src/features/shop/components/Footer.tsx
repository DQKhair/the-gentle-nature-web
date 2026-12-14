import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import logoMark from "../assets/logo-mark.png";
import { navLinks } from "../content";
import { PRIVACY_POLICY_PATH } from "../privacyPolicy";
import { categories } from "../products";
import { EmailLink } from "./EmailLink";
import { FacebookLink } from "./FacebookLink";
import { NewsletterForm } from "./NewsletterForm";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";
import { ZaloLink } from "./ZaloLink";

const linkClass =
  "inline-block transition duration-200 hover:translate-x-1 hover:text-white";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="text-sm">
      <h2 className="font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <SectionLink href={link.href} className={linkClass}>
              {link.label}
            </SectionLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const categoryLinks = categories.map((category) => ({
    label: category.name,
    href: "/#products",
  }));

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-brand to-ink text-white/75">
      <div
        aria-hidden="true"
        className="blob top-[-30%] right-[-10%] h-96 w-96 bg-white/5"
      />
      <div
        aria-hidden="true"
        className="blob bottom-[-40%] left-[-10%] h-80 w-80 bg-sun/10 [animation-delay:-7s]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <Reveal>
          <Link
            href="/"
            aria-label={`${siteConfig.localName} - trang chủ`}
            className="inline-flex items-center gap-3"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white p-1.5 shadow-md">
              <Image
                src={logoMark}
                alt={`Logo ${siteConfig.localName}`}
                width={48}
                height={48}
              />
            </span>
            <span className="leading-tight">
              <span className="block text-xl font-bold text-white">
                Tiệm Mộc <span className="text-sun">Lành</span>
              </span>
              <span className="block text-[10px] tracking-[0.2em] text-white/60 uppercase">
                {siteConfig.name}
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Sản phẩm chăm sóc cơ thể và gia đình từ thành phần thiên nhiên.
          </p>
          <div className="mt-5 flex flex-col items-start gap-2">
            {siteConfig.zaloContacts.map(({ phone, label }) => (
              <ZaloLink
                key={phone}
                phone={phone}
                label={label}
                className="bg-white/10 text-white hover:bg-white/20"
              />
            ))}
            <EmailLink className="bg-white/10 text-white hover:bg-white/20" />
            <FacebookLink
              variant="pill"
              className="min-h-11 bg-white/10 text-white hover:bg-[#1877f2]"
            />
          </div>
        </Reveal>
        <Reveal delay={80}>
          <FooterColumn title="Sản phẩm" links={categoryLinks} />
        </Reveal>
        <Reveal delay={160}>
          <FooterColumn title="Khám phá" links={[...navLinks]} />
        </Reveal>
        <Reveal delay={240}>
          <NewsletterForm />
        </Reveal>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-white/55 sm:flex-row">
          <span>
            © 2026 {siteConfig.localName} - {siteConfig.name}.
          </span>
          <Link
            href={PRIVACY_POLICY_PATH}
            className="transition-colors hover:text-white"
          >
            Chính sách bảo mật
          </Link>
        </div>
      </div>
    </footer>
  );
}
