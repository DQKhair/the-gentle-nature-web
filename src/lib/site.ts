const httpsUrlOrUndefined = (value: string | undefined) =>
  value?.startsWith("https://") ? value : undefined;

export const siteConfig = {
  name: "The Gentle Nature",
  localName: "Tiệm Mộc Lành",
  description:
    "Dầu gội, sữa tắm, chăm sóc da, nước súc miệng, nước giặt, nước rửa chén và tẩy rửa đa năng từ thành phần thiên nhiên.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "vi_VN",
  currency: "VND",
  /** Facebook fanpage. Set NEXT_PUBLIC_FACEBOOK_URL in .env.local; links are hidden while it is empty. */
  facebookUrl: httpsUrlOrUndefined(process.env.NEXT_PUBLIC_FACEBOOK_URL),
} as const;
