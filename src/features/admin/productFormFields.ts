import { VARIANT_TONE_IDS } from "../shop/variantTones";
import type { ProductFormValues } from "./productForm";

export type ProductTextFieldName = Exclude<keyof ProductFormValues, "inStock" | "category">;

export type ProductTextFieldSpec = {
  name: ProductTextFieldName;
  label: string;
  hint?: string;
  /** Rows of a textarea. Without it the field is a single-line input. */
  rows?: number;
  required?: boolean;
  inputMode?: "numeric";
};

/** Short fields, shown in two columns. */
export const PRODUCT_MAIN_FIELDS: ProductTextFieldSpec[] = [
  { name: "name", label: "Tên sản phẩm", required: true },
  {
    name: "slug",
    label: "Đường dẫn (slug)",
    hint: "Chữ thường không dấu, số và dấu gạch, ví dụ dau-goi-hoa-vuong. Để trống để tạo từ tên.",
  },
  { name: "price", label: "Giá bán (đ)", required: true, inputMode: "numeric" },
  {
    name: "oldPrice",
    label: "Giá cũ (đ)",
    hint: "Chỉ điền khi đang giảm giá thật. Phải lớn hơn giá bán.",
    inputMode: "numeric",
  },
  { name: "size", label: "Dung tích / quy cách", required: true, hint: "Ví dụ: Chai 250ml" },
  { name: "badge", label: "Nhãn nổi bật", hint: "Ví dụ: Bán chạy. Để trống nếu không có." },
  { name: "origin", label: "Xuất xứ" },
  {
    name: "sortOrder",
    label: "Thứ tự hiển thị",
    hint: "Số nhỏ hiện trước. Sản phẩm đầu tiên của danh mục là ảnh bìa danh mục.",
    inputMode: "numeric",
  },
];

/** Long texts and lists, one item per line. */
export const PRODUCT_TEXT_FIELDS: ProductTextFieldSpec[] = [
  { name: "summary", label: "Mô tả ngắn", required: true, rows: 3 },
  { name: "description", label: "Mô tả chi tiết", required: true, rows: 6 },
  {
    name: "benefits",
    label: "Công dụng",
    hint: "Mỗi dòng một ý, dạng Tiêu đề: nội dung.",
    rows: 5,
  },
  { name: "ingredients", label: "Thành phần", hint: "Mỗi dòng một thành phần.", rows: 4 },
  {
    name: "usage",
    label: "Cách dùng",
    hint: "Mỗi dòng một bước. Để trống nếu nhà cung cấp không ghi.",
    rows: 4,
  },
  { name: "cautions", label: "Lưu ý", hint: "Mỗi dòng một lưu ý.", rows: 3 },
  { name: "suitableFor", label: "Phù hợp với", rows: 2 },
  {
    name: "variants",
    label: "Phân loại",
    hint: `Mỗi dòng: mã | tên hiển thị | màu nút (tùy chọn: ${VARIANT_TONE_IDS.join(", ")}). Ví dụ: women | Nữ | pink. Để trống nếu chỉ có một loại.`,
    rows: 3,
  },
];
