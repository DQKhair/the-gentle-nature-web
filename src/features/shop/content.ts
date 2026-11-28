import type { BottleShape } from "./products";

export const navLinks = [
  { label: "Danh mục", href: "#danh-muc" },
  { label: "Sản phẩm", href: "#san-pham" },
  { label: "Đánh giá", href: "#danh-gia" },
  { label: "Ưu đãi", href: "#uu-dai" },
] as const;

export const trustItems = [
  "Thuần chay",
  "Không paraben",
  "Chiết xuất thiên nhiên",
  "Da nhạy cảm dùng được",
  "Không thử nghiệm trên động vật",
  "Đã kiểm nghiệm da liễu",
] as const;

export type HeroSlide = {
  tag: string;
  title: string;
  text: string;
  cta: string;
  gradient: string;
  items: { shape: BottleShape; color: string }[];
};

export const heroSlides: HeroSlide[] = [
  {
    tag: "Chăm sóc tóc",
    title: "Mái tóc khỏe từ thiên nhiên",
    text: "Dầu gội bồ kết, gừng và trà xanh. Sạch gàu, giảm rụng, không paraben.",
    cta: "Mua dầu gội",
    gradient: "from-[#e4f1df] via-[#f3f8ef] to-[#d6ead2]",
    items: [
      { shape: "pump", color: "#7fb77e" },
      { shape: "pump", color: "#5f9f6a" },
    ],
  },
  {
    tag: "Bảo vệ da mỗi ngày",
    title: "Chống nắng nhẹ, không bết dính",
    text: "SPF50+ PA++++, nâng tông tự nhiên và thấm nhanh trong vài giây.",
    cta: "Mua chống nắng",
    gradient: "from-[#fff3cf] via-[#fffaf0] to-[#fde8a8]",
    items: [
      { shape: "tube", color: "#f4c542" },
      { shape: "bottle", color: "#f2a65a" },
    ],
  },
  {
    tag: "Da sạch, da sáng",
    title: "Combo sạch da từ A đến Z",
    text: "Sữa rửa mặt, tẩy tế bào chết và kem chấm mụn. Giảm 25% khi mua combo.",
    cta: "Xem combo",
    gradient: "from-[#fde4ec] via-[#fff6f9] to-[#f4d6e6]",
    items: [
      { shape: "tube", color: "#6cc4c4" },
      { shape: "jar", color: "#e58fa8" },
      { shape: "tube", color: "#9a8cd8" },
    ],
  },
];

export const reviews = [
  { name: "Minh Anh", text: "Dầu gội bồ kết dùng hai tuần là hết ngứa da đầu. Mùi dễ chịu, không bết tóc.", tag: "Dầu gội" },
  { name: "Hoài Thu", text: "Kem chống nắng nhẹ, không để lại vệt trắng và không gây bí da dù mình da dầu.", tag: "Chống nắng" },
  { name: "Quốc Bảo", text: "Kem chấm mụn xẹp nhanh sau vài ngày, vết thâm mờ dần. Sẽ mua lại.", tag: "Kem mụn" },
  { name: "Thảo Vy", text: "Tẩy tế bào chết cà phê làm da mịn rõ rệt mà không rát. Đóng gói đẹp.", tag: "Tẩy da chết" },
];
