import Link from "next/link";
import { counts, countPendingMembers, countNewPrayers } from "@/lib/content";
import { currentAdmin } from "@/lib/auth";
import { PageHeader } from "./ui";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const [admin, c, pending, newPrayers] = await Promise.all([
    currentAdmin(),
    counts(),
    countPendingMembers(),
    countNewPrayers(),
  ]);

  const cards: Array<{
    href: string;
    label: string;
    count: number;
    desc: string;
    badge?: string;
  }> = [
    { href: "/admin/posts", label: "News Posts", count: c.posts, desc: "Updates and stories from church life." },
    { href: "/admin/events", label: "Events", count: c.events, desc: "Upcoming services and gatherings." },
    { href: "/admin/announcements", label: "Announcements", count: c.announcements, desc: "Notices shown on the homepage." },
    {
      href: "/admin/members",
      label: "Members",
      count: c.members,
      desc: "Your private church directory.",
      badge: pending > 0 ? `${pending} pending` : undefined,
    },
    {
      href: "/admin/prayer",
      label: "Prayer Requests",
      count: c.prayers,
      desc: "Requests sent from the website.",
      badge: newPrayers > 0 ? `${newPrayers} new` : undefined,
    },
  ];

  return (
    <>
      <PageHeader
        title={`Welcome, ${admin}`}
        subtitle="Manage what appears on your church website."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-navy-deep hover:shadow-md"
          >
            <div className="flex items-baseline justify-between">
              <h2 className="font-heading text-lg text-slate-900">
                {card.label}
              </h2>
              <span className="font-heading text-3xl font-600 text-navy-deep">
                {card.count}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500">{card.desc}</p>
            {card.badge && (
              <span className="mt-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                {card.badge}
              </span>
            )}
            <span className="mt-4 inline-block text-sm font-medium text-navy-deep group-hover:underline">
              Manage →
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-lg text-slate-900">Quick tips</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>• New items are <strong>published</strong> by default — uncheck the box to keep a draft hidden.</li>
          <li>• Events automatically leave the homepage once their date has passed.</li>
          <li>• Change your password any time under <Link href="/admin/settings" className="text-navy-deep underline">Settings</Link>.</li>
        </ul>
      </div>
    </>
  );
}
