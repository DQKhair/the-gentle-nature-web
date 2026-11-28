import { siteConfig } from "@/lib/site";
import { categories } from "../products";

export function Footer() {
  return (
    <footer className="bg-ink py-14 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div>
          <div className="font-display text-xl text-white">{siteConfig.name}</div>
          <p className="mt-3 text-sm">Chăm sóc tóc và da dịu nhẹ từ thành phần thiên nhiên.</p>
        </div>
        <div className="text-sm">
          <div className="font-semibold text-white">Sản phẩm</div>
          <ul className="mt-3 space-y-2">
            {categories.map((category) => (
              <li key={category.id}>{category.name}</li>
            ))}
          </ul>
        </div>
        <form className="text-sm" action="#">
          <label htmlFor="email" className="font-semibold text-white">
            Nhận ưu đãi qua email
          </label>
          <div className="mt-3 flex gap-2">
            <input
              id="email"
              type="email"
              placeholder="Email của bạn"
              className="w-full rounded-full bg-white/10 px-4 py-2.5 text-white outline-none placeholder:text-white/50 focus:bg-white/20"
            />
            <button className="rounded-full bg-sun px-5 font-semibold text-ink">Gửi</button>
          </div>
        </form>
      </div>
      <div className="mt-10 text-center text-xs text-white/50">
        © 2026 {siteConfig.name}. Trang demo.
      </div>
    </footer>
  );
}
