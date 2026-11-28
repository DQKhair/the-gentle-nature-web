// No imports in this file: scripts/excel-to-json.mts loads it directly with Node.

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

export const categories: Category[] = [
  {
    id: "shampoo",
    name: "Dầu gội",
    shape: "pump",
    color: "#7fb77e",
    blurb: "Sạch da đầu, tóc suôn mượt",
  },
  {
    id: "body-wash",
    name: "Sữa tắm",
    shape: "bottle",
    color: "#f2a65a",
    blurb: "Sạch dịu, giữ ẩm cho da",
  },
  {
    id: "face-wash",
    name: "Sữa rửa mặt",
    shape: "tube",
    color: "#6cc4c4",
    blurb: "Giảm nhờn, không khô da",
  },
  {
    id: "scrub",
    name: "Tẩy tế bào chết",
    shape: "jar",
    color: "#e58fa8",
    blurb: "Da sáng mịn tự nhiên",
  },
  {
    id: "acne",
    name: "Kem trị mụn",
    shape: "tube",
    color: "#9a8cd8",
    blurb: "Làm dịu mụn, mờ thâm",
  },
  {
    id: "sunscreen",
    name: "Chống nắng",
    shape: "tube",
    color: "#f4c542",
    blurb: "SPF50+ PA+++ dùng hằng ngày",
  },
];

export const categoryIds: CategoryId[] = categories.map((c) => c.id);
