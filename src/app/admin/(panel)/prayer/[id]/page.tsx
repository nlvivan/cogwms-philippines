import Link from "next/link";
import { notFound } from "next/navigation";
import { getPrayerRequest } from "@/lib/content";
import { setPrayerStatusAction, deletePrayerAction } from "../../../actions";
import { PageHeader, Card } from "../../ui";
import SubmitButton from "../../SubmitButton";

export const dynamic = "force-dynamic";

function when(iso: string) {
  const d = new Date(iso.replace(" ", "T") + "Z");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default async function PrayerDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const r = await getPrayerRequest(Number(id));
  if (!r) notFound();

  return (
    <>
      <PageHeader title="Prayer Request" subtitle={r.name || "Anonymous"} />

      <Link
        href="/admin/prayer"
        className="mb-4 inline-block text-sm text-navy-deep hover:underline"
      >
        ← Back to all requests
      </Link>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="font-heading text-lg text-slate-900">
              {r.name || "Anonymous"}
            </p>
            <p className="text-xs text-slate-400">{when(r.created_at)}</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              r.status === "new"
                ? "bg-amber-100 text-amber-700"
                : r.status === "prayed"
                  ? "bg-green-100 text-green-700"
                  : "bg-slate-200 text-slate-500"
            }`}
          >
            {r.status === "new"
              ? "New"
              : r.status === "prayed"
                ? "Prayed"
                : "Archived"}
          </span>
        </div>

        <p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-slate-800">
          {r.request}
        </p>

        {(r.email || r.phone) && (
          <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-sm">
            {r.email && (
              <a href={`mailto:${r.email}`} className="text-navy-deep hover:underline">
                ✉ {r.email}
              </a>
            )}
            {r.phone && (
              <a href={`tel:${r.phone}`} className="text-navy-deep hover:underline">
                ☎ {r.phone}
              </a>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {r.status !== "prayed" && (
            <form action={setPrayerStatusAction}>
              <input type="hidden" name="id" value={r.id} />
              <input type="hidden" name="status" value="prayed" />
              <input type="hidden" name="redirect" value={`/admin/prayer/${r.id}`} />
              <SubmitButton>✓ Mark as prayed</SubmitButton>
            </form>
          )}
          {r.status !== "archived" && (
            <form action={setPrayerStatusAction}>
              <input type="hidden" name="id" value={r.id} />
              <input type="hidden" name="status" value="archived" />
              <input type="hidden" name="redirect" value={`/admin/prayer/${r.id}`} />
              <button
                type="submit"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Archive
              </button>
            </form>
          )}
        </div>
      </Card>

      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium text-red-800">Delete this request</p>
            <p className="text-sm text-red-600">This cannot be undone.</p>
          </div>
          <form action={deletePrayerAction}>
            <input type="hidden" name="id" value={r.id} />
            <SubmitButton variant="danger" pendingText="Deleting…">
              Delete
            </SubmitButton>
          </form>
        </div>
      </div>
    </>
  );
}
