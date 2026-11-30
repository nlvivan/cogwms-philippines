import Image from "next/image";
import { site } from "@/lib/site";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="grid min-h-dvh place-items-center bg-navy-deep px-5 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white shadow-lg">
            <Image
              src="/brand/logo.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
          </span>
          <h1 className="mt-4 font-heading text-2xl text-white">
            {site.name}
          </h1>
          <p className="text-sm text-white/60">Admin Panel</p>
        </div>

        <div className="rounded-2xl bg-white p-7 shadow-xl">
          <LoginForm next={next ?? "/admin"} />
        </div>

        <p className="mt-6 text-center text-xs text-white/40">
          {site.family}
        </p>
      </div>
    </main>
  );
}
