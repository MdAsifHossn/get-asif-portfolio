import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-auth";
import { getSavedContent } from "@/lib/content-repository";
import AdminDashboard from "@/components/admin/admin-dashboard";

export const metadata = { title: "Content dashboard", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!await verifyAdminToken(cookies().get(ADMIN_COOKIE)?.value)) redirect("/admin/login");
  const content = await getSavedContent().catch(error => {
    console.error("Could not load content for the dashboard.", error);
    return null;
  });
  if (!content) return (
    <main className="section-tint grid min-h-screen place-items-center px-4">
      <div className="panel max-w-sm p-6 text-center">
        <h1 className="text-lg font-bold">Your content couldn&apos;t be loaded</h1>
        <p className="lede mt-2">The database didn&apos;t answer. Editing is off so nothing saved is overwritten. Your website is still online.</p>
        <a href="/admin" className="btn btn-primary mt-5">Try again</a>
      </div>
    </main>
  );
  return <AdminDashboard initialContent={content} />;
}
