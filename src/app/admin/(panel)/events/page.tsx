import Link from "next/link";
import { listEvents } from "@/lib/content";
import { PageHeader, LinkButton, Pill } from "../ui";

export const dynamic = "force-dynamic";

function fmt(iso: string) {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function EventsList() {
  const events = await listEvents();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHeader
        title="Events"
        subtitle="Upcoming services and gatherings. Past events hide themselves automatically."
        action={<LinkButton href="/admin/events/new">+ New event</LinkButton>}
      />

      {events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-500">No events yet.</p>
          <div className="mt-4 inline-block">
            <LinkButton href="/admin/events/new">+ Create your first event</LinkButton>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ul className="divide-y divide-slate-100">
            {events.map((e) => {
              const past = e.event_date < today;
              return (
                <li key={e.id}>
                  <Link
                    href={`/admin/events/${e.id}`}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {e.title}
                      </p>
                      <p className="mt-0.5 truncate text-sm text-slate-500">
                        {fmt(e.event_date)}
                        {e.time_label ? ` · ${e.time_label}` : ""}
                        {past ? " · past" : ""}
                      </p>
                    </div>
                    <Pill published={e.published} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
