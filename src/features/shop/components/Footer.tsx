import Image from "next/image";
import { siteConfig } from "@/lib/site";
import logoFull from "../assets/logo-full.png";
import { categories } from "../products";
import { NewsletterForm } from "./NewsletterForm";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-cream py-14 text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <Reveal delay={0}>
          <Image
            src={logoFull}
            alt={`Logo ${siteConfig.localName} - ${siteConfig.name}`}
            width={192}
            className="h-auto w-40 md:w-48"
          />
          <p className="mt-3 text-sm">Chăm sóc tóc và da dịu nhẹ từ thành phần thiên nhiên.</p>
        </Reveal>
        <Reveal delay={80} className="text-sm">
          <div className="font-semibold text-ink">Sản phẩm</div>
          <ul className="mt-3 space-y-2">
            {categories.map((category) => (
              <li key={category.id}>
                <a
                  href="#san-pham"
                  className="link-underline inline-block transition-transform duration-200 hover:translate-x-1 hover:text-ink"
                >
                  {category.name}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={160}>
          <NewsletterForm />
        </Reveal>
      </div>
      <div className="mt-10 text-center text-xs text-muted/70">
        © 2026 {siteConfig.localName} - {siteConfig.name}. Trang demo.
      </div>
    </footer>
  );
}
