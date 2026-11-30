import Link from "next/link";
import { listPosts } from "@/lib/content";
import { PageHeader, LinkButton, Pill } from "../ui";

export const dynamic = "force-dynamic";

export default async function PostsList() {
  const posts = await listPosts();

  return (
    <>
      <PageHeader
        title="News Posts"
        subtitle="Updates and stories shown in the “Latest News” section."
        action={<LinkButton href="/admin/posts/new">+ New post</LinkButton>}
      />

      {posts.length === 0 ? (
        <Empty />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ul className="divide-y divide-slate-100">
            {posts.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/admin/posts/${p.id}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">{p.title}</p>
                    <p className="mt-0.5 truncate text-sm text-slate-500">
                      {p.date_label || "No date"}
                      {p.verse ? ` · ${p.verse}` : ""}
                    </p>
                  </div>
                  <Pill published={p.published} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function Empty() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <p className="text-slate-500">No posts yet.</p>
      <div className="mt-4 inline-block">
        <LinkButton href="/admin/posts/new">+ Create your first post</LinkButton>
      </div>
    </div>
  );
}
