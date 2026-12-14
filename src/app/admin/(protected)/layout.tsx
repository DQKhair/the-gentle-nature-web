import { requireAdminToken } from "@/features/admin/api/adminSession";
import { AdminNav } from "@/features/admin/components/AdminNav";

/** Every admin screen except sign-in. Without a token cookie the admin is sent to the sign-in page. */
export default async function ProtectedAdminLayout({ children }: LayoutProps<"/admin">) {
  await requireAdminToken();
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>
    </>
  );
}
