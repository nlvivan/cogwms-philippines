import Link from "next/link";
import { listMembers, countPendingMembers, type Member } from "@/lib/content";
import { approveMemberAction, rejectMemberAction } from "../../actions";
import { PageHeader, LinkButton } from "../ui";

export const dynamic = "force-dynamic";

function StatusBadge({ member }: { member: Member }) {
  if (member.status === "pending")
    return (
      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
        Pending
      </span>
    );
  if (member.status === "rejected")
    return (
      <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-500">
        Rejected
      </span>
    );
  return member.active ? (
    <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
      Active
    </span>
  ) : (
    <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600">
      Inactive
    </span>
  );
}

const FILTERS = [
  { key: undefined, label: "All" },
  { key: "pending" as const, label: "Pending" },
  { key: "approved" as const, label: "Approved" },
  { key: "rejected" as const, label: "Rejected" },
];

export default async function MembersList({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q, status } = await searchParams;
  const validStatus =
    status === "pending" || status === "approved" || status === "rejected"
      ? status
      : undefined;
  const [members, pending] = await Promise.all([
    listMembers({ search: q, status: validStatus }),
    countPendingMembers(),
  ]);

  return (
    <>
      <PageHeader
        title="Members"
        subtitle="Your church directory. This information stays private — it is never shown on the public website."
        action={<LinkButton href="/admin/members/new">+ Add member</LinkButton>}
      />

      {pending > 0 && !validStatus && (
        <Link
          href="/admin/members?status=pending"
          className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3.5 transition hover:bg-amber-100"
        >
          <span className="text-sm font-medium text-amber-800">
            {pending} membership{pending === 1 ? "" : "s"} awaiting your approval
          </span>
          <span className="text-sm font-medium text-amber-700">Review →</span>
        </Link>
      )}

      {/* Filters */}
      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const active = validStatus === f.key;
          const href = f.key
            ? `/admin/members?status=${f.key}`
            : "/admin/members";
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
              {f.key === "pending" && pending > 0 && (
                <span className="ml-1.5 rounded-full bg-amber-500 px-1.5 text-xs text-white">
                  {pending}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      <form method="get" className="mb-5 flex gap-2">
        {validStatus && <input type="hidden" name="status" value={validStatus} />}
        <input
          type="search"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Search by name, role, email, or phone…"
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-navy-deep"
        />
        <button
          type="submit"
          className="rounded-lg bg-navy-deep px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          Search
        </button>
      </form>

      {members.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-500">
            {q || validStatus ? "No members match this view." : "No members yet."}
          </p>
          {!q && !validStatus && (
            <div className="mt-4 inline-block">
              <LinkButton href="/admin/members/new">
                + Add your first member
              </LinkButton>
            </div>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ul className="divide-y divide-slate-100">
            {members.map((m) =>
              m.status === "pending" ? (
                <li key={m.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-medium text-slate-900">
                          {m.full_name}
                        </p>
                        <StatusBadge member={m} />
                      </div>
                      <p className="mt-0.5 truncate text-sm text-slate-500">
                        {[m.email, m.phone].filter(Boolean).join(" · ") ||
                          "No contact details"}
                      </p>
                      {m.notes && (
                        <p className="mt-1 line-clamp-2 text-sm text-slate-400">
                          “{m.notes}”
                        </p>
                      )}
                    </div>
                    <div className="flex flex-none items-center gap-2">
                      <form action={approveMemberAction}>
                        <input type="hidden" name="id" value={m.id} />
                        <button
                          type="submit"
                          className="rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-green-700"
                        >
                          Approve
                        </button>
                      </form>
                      <form action={rejectMemberAction}>
                        <input type="hidden" name="id" value={m.id} />
                        <button
                          type="submit"
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                          Reject
                        </button>
                      </form>
                      <Link
                        href={`/admin/members/${m.id}`}
                        className="rounded-lg px-2 py-1.5 text-sm font-medium text-navy-deep hover:underline"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={m.id}>
                  <Link
                    href={`/admin/members/${m.id}`}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">
                        {m.full_name}
                      </p>
                      <p className="mt-0.5 truncate text-sm text-slate-500">
                        {[m.role, m.phone, m.email].filter(Boolean).join(" · ") ||
                          "No contact details"}
                      </p>
                    </div>
                    <StatusBadge member={m} />
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      )}

      <p className="mt-4 text-xs text-slate-400">
        {members.length} member{members.length === 1 ? "" : "s"} shown.
      </p>
    </>
  );
}
