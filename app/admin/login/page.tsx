import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import AdminLoginForm from "@/components/admin/admin-login-form";

export const metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await verifyAdminToken(cookies().get(ADMIN_COOKIE)?.value))
    redirect("/admin");
  return (
    <main className="section-tint grid min-h-screen place-items-center px-4 py-12">
      <AdminLoginForm />
    </main>
  );
}
