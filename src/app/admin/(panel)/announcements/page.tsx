import Link from "next/link";
import { listAnnouncements } from "@/lib/content";
import { PageHeader, LinkButton, Pill } from "../ui";

export const dynamic = "force-dynamic";

export default async function AnnouncementsList() {
  const items = await listAnnouncements();

  return (
    <>
      <PageHeader
        title="Announcements"
        subtitle="Short notices shown in the Announcements section of the homepage."
        action={
          <LinkButton href="/admin/announcements/new">+ New announcement</LinkButton>
        }
      />

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-500">No announcements yet.</p>
          <div className="mt-4 inline-block">
            <LinkButton href="/admin/announcements/new">
              + Create your first announcement
            </LinkButton>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ul className="divide-y divide-slate-100">
            {items.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/admin/announcements/${a.id}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-slate-600">
                      {a.tag}
                    </span>
                    <p className="mt-1.5 truncate text-sm text-slate-600">{a.text}</p>
                  </div>
                  <Pill published={a.published} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
