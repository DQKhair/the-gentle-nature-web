import { redirect } from "next/navigation";
import { ADMIN_PRODUCTS_PATH } from "@/features/admin/adminPaths";

export default function AdminHomePage() {
  redirect(ADMIN_PRODUCTS_PATH);
}
