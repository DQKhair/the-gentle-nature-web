// No imports in this file: scripts/excel-to-json.mts loads it directly with Node.

export type CategoryId =
  | "shampoo"
  | "body-wash"
  | "face-wash"
  | "scrub"
  | "acne"
  | "sunscreen"
  | "intimate-care"
  | "mouthwash"
  | "massage-balm"
  | "laundry"
  | "dish-soap"
  | "surface-cleaner";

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
  {
    id: "intimate-care",
    name: "Vệ sinh vùng kín",
    shape: "pump",
    color: "#b58ad6",
    blurb: "Làm sạch dịu nhẹ, khử mùi",
  },
  {
    id: "mouthwash",
    name: "Nước súc miệng",
    shape: "bottle",
    color: "#5fb3d9",
    blurb: "Hơi thở thơm mát",
  },
  {
    id: "massage-balm",
    name: "Cao xoa bóp",
    shape: "jar",
    color: "#4f8a6b",
    blurb: "Thư giãn vai gáy",
  },
  {
    id: "laundry",
    name: "Nước giặt",
    shape: "bottle",
    color: "#7aa6e0",
    blurb: "Sạch vải, giữ màu, mềm vải",
  },
  {
    id: "dish-soap",
    name: "Nước rửa chén",
    shape: "pump",
    color: "#f08a4b",
    blurb: "Sạch dầu mỡ, dịu da tay",
  },
  {
    id: "surface-cleaner",
    name: "Tẩy rửa đa năng",
    shape: "bottle",
    color: "#8cc63f",
    blurb: "Sạch nhanh inox, gỗ, gạch",
  },
];

export const categoryIds: CategoryId[] = categories.map((c) => c.id);
