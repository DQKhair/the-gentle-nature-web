export type CategoryId =
  | "shampoo"
  | "body-wash"
  | "face-wash"
  | "scrub"
  | "acne"
  | "sunscreen";

export type BottleShape = "pump" | "bottle" | "tube" | "jar";

export type Category = {
  id: CategoryId;
  name: string;
  shape: BottleShape;
  color: string;
  blurb: string;
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  note: string;
};

export const categories: Category[] = [
  { id: "shampoo", name: "Dầu gội", shape: "pump", color: "#7fb77e", blurb: "Tóc mềm mượt, sạch gàu" },
  { id: "body-wash", name: "Sữa tắm", shape: "bottle", color: "#f2a65a", blurb: "Hương thơm dịu nhẹ cả ngày" },
  { id: "face-wash", name: "Sữa rửa mặt", shape: "tube", color: "#6cc4c4", blurb: "Làm sạch sâu, không khô da" },
  { id: "scrub", name: "Tẩy tế bào chết", shape: "jar", color: "#e58fa8", blurb: "Da sáng mịn tự nhiên" },
  { id: "acne", name: "Kem trị mụn", shape: "tube", color: "#9a8cd8", blurb: "Giảm mụn, mờ thâm" },
  { id: "sunscreen", name: "Chống nắng", shape: "tube", color: "#f4c542", blurb: "SPF50+ PA++++ nhẹ mặt" },
];

export const products: Product[] = [
  { id: "p1", name: "Dầu gội bồ kết & gừng", category: "shampoo", price: 189000, oldPrice: 229000, rating: 4.8, reviews: 342, badge: "Bán chạy", note: "Chai 350ml" },
  { id: "p2", name: "Dầu gội trà xanh phục hồi", category: "shampoo", price: 215000, rating: 4.7, reviews: 187, note: "Chai 350ml" },
  { id: "p3", name: "Sữa tắm hoa sen dưỡng ẩm", category: "body-wash", price: 169000, rating: 4.9, reviews: 410, badge: "Mới", note: "Chai 500ml" },
  { id: "p4", name: "Sữa tắm cam ngọt sảng khoái", category: "body-wash", price: 159000, oldPrice: 199000, rating: 4.6, reviews: 128, note: "Chai 500ml" },
  { id: "p5", name: "Sữa rửa mặt rau má dịu nhẹ", category: "face-wash", price: 145000, rating: 4.8, reviews: 506, badge: "Bán chạy", note: "Tuýp 120ml" },
  { id: "p6", name: "Sữa rửa mặt than hoạt tính", category: "face-wash", price: 155000, rating: 4.5, reviews: 96, note: "Tuýp 120ml" },
  { id: "p7", name: "Tẩy tế bào chết cà phê", category: "scrub", price: 175000, oldPrice: 210000, rating: 4.7, reviews: 233, note: "Hũ 200g" },
  { id: "p8", name: "Tẩy da chết mặt AHA nhẹ", category: "scrub", price: 195000, rating: 4.6, reviews: 144, badge: "Mới", note: "Tuýp 100ml" },
  { id: "p9", name: "Kem chấm mụn diếp cá", category: "acne", price: 135000, rating: 4.7, reviews: 301, badge: "Bán chạy", note: "Tuýp 20g" },
  { id: "p10", name: "Gel giảm mụn & mờ thâm", category: "acne", price: 165000, oldPrice: 190000, rating: 4.8, reviews: 212, note: "Tuýp 30g" },
  { id: "p11", name: "Kem chống nắng SPF50+ nâng tông", category: "sunscreen", price: 225000, rating: 4.9, reviews: 628, badge: "Yêu thích", note: "Tuýp 50ml" },
  { id: "p12", name: "Chống nắng dạng sữa cho da dầu", category: "sunscreen", price: 205000, oldPrice: 245000, rating: 4.6, reviews: 175, note: "Chai 60ml" },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(value);

export const getCategory = (id: CategoryId) =>
  categories.find((c) => c.id === id) as Category;

export const filterProducts = (category: CategoryId | "all") =>
  category === "all" ? products : products.filter((p) => p.category === category);
