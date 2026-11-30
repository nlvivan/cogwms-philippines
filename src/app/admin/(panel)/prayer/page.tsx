import Link from "next/link";
import {
  listPrayerRequests,
  countNewPrayers,
  type PrayerRequest,
  type PrayerStatus,
} from "@/lib/content";
import { setPrayerStatusAction } from "../../actions";
import { PageHeader } from "../ui";

export const dynamic = "force-dynamic";

function StatusBadge({ status }: { status: PrayerStatus }) {
  if (status === "new")
    return (
      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
        New
      </span>
    );
  if (status === "prayed")
    return (
      <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
        Prayed
      </span>
    );
  return (
    <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-500">
      Archived
    </span>
  );
}

function when(iso: string) {
  const d = new Date(iso.replace(" ", "T") + "Z");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const FILTERS = [
  { key: undefined, label: "All" },
  { key: "new" as const, label: "New" },
  { key: "prayed" as const, label: "Prayed" },
  { key: "archived" as const, label: "Archived" },
];

export default async function PrayerInbox({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const valid =
    status === "new" || status === "prayed" || status === "archived"
      ? status
      : undefined;
  const [requests, newCount] = await Promise.all([
    listPrayerRequests({ status: valid }),
    countNewPrayers(),
  ]);

  return (
    <>
      <PageHeader
        title="Prayer Requests"
        subtitle="Requests sent from the website. These are private and only seen by church leaders."
      />

      {newCount > 0 && !valid && (
        <Link
          href="/admin/prayer?status=new"
          className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3.5 transition hover:bg-amber-100"
        >
          <span className="text-sm font-medium text-amber-800">
            {newCount} new prayer request{newCount === 1 ? "" : "s"} to pray over
          </span>
          <span className="text-sm font-medium text-amber-700">View →</span>
        </Link>
      )}

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = valid === f.key;
          const href = f.key ? `/admin/prayer?status=${f.key}` : "/admin/prayer";
          return (
            <Link
              key={f.label}
              href={href}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                active
                  ? "bg-navy-deep text-white"
                  : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {f.label}
              {f.key === "new" && newCount > 0 && (
                <span className="ml-1.5 rounded-full bg-amber-500 px-1.5 text-xs text-white">
                  {newCount}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {requests.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-500">
            {valid ? "Nothing here." : "No prayer requests yet."}
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {requests.map((r) => (
            <PrayerCard key={r.id} r={r} />
          ))}
        </ul>
      )}
    </>
  );
}

function PrayerCard({ r }: { r: PrayerRequest }) {
  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium text-slate-900">
              {r.name || "Anonymous"}
            </p>
            <StatusBadge status={r.status} />
          </div>
          <p className="mt-0.5 text-xs text-slate-400">
            {when(r.created_at)}
            {(r.email || r.phone) &&
              ` · ${[r.email, r.phone].filter(Boolean).join(" · ")}`}
          </p>
        </div>
      </div>

      <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-700">
        {r.request}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {r.status !== "prayed" && (
          <form action={setPrayerStatusAction}>
            <input type="hidden" name="id" value={r.id} />
            <input type="hidden" name="status" value="prayed" />
            <button
              type="submit"
              className="rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-green-700"
            >
              ✓ Mark as prayed
            </button>
          </form>
        )}
        {r.status === "prayed" && (
          <form action={setPrayerStatusAction}>
            <input type="hidden" name="id" value={r.id} />
            <input type="hidden" name="status" value="new" />
            <button
              type="submit"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Mark as new
            </button>
          </form>
        )}
        {r.status !== "archived" ? (
          <form action={setPrayerStatusAction}>
            <input type="hidden" name="id" value={r.id} />
            <input type="hidden" name="status" value="archived" />
            <button
              type="submit"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Archive
            </button>
          </form>
        ) : (
          <form action={setPrayerStatusAction}>
            <input type="hidden" name="id" value={r.id} />
            <input type="hidden" name="status" value="new" />
            <button
              type="submit"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Restore
            </button>
          </form>
        )}
        <Link
          href={`/admin/prayer/${r.id}`}
          className="ml-auto rounded-lg px-2 py-1.5 text-sm font-medium text-navy-deep hover:underline"
        >
          Open →
        </Link>
      </div>
    </li>
  );
}
