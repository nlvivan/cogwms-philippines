import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { logoutAction } from "../actions";
import { site } from "@/lib/site";
import AdminNav from "./AdminNav";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900 md:grid md:grid-cols-[250px_1fr]">
      {/* Sidebar */}
      <aside className="flex flex-col bg-navy-deep text-white md:min-h-dvh">
        <div className="flex items-center gap-3 px-5 py-5">
          <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white">
            <Image
              src="/brand/logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
          </span>
          <div className="leading-tight">
            <p className="font-heading text-sm">{site.name}</p>
            <p className="text-[0.7rem] text-white/50">Admin Panel</p>
          </div>
        </div>

        <AdminNav />

        <div className="mt-auto border-t border-white/10 px-5 py-4">
          <p className="mb-3 truncate text-xs text-white/50">
            Signed in as <span className="text-white/80">{admin}</span>
          </p>
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              target="_blank"
              className="text-xs text-white/70 underline-offset-4 hover:underline"
            >
              View site ↗
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-lg bg-white/10 px-3 py-1.5 text-xs text-white transition-colors hover:bg-white/20"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="px-5 py-8 sm:px-8 md:py-10">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
