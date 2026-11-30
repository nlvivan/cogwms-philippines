import { notFound } from "next/navigation";
import { getPost } from "@/lib/content";
import { deletePostAction } from "../../../actions";
import { PageHeader } from "../../ui";
import SubmitButton from "../../SubmitButton";
import PostForm from "../PostForm";

export const dynamic = "force-dynamic";

export default async function EditPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(Number(id));
  if (!post) notFound();

  return (
    <>
      <PageHeader title="Edit Post" subtitle={post.title} />
      <PostForm post={post} />

      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium text-red-800">Delete this post</p>
            <p className="text-sm text-red-600">This cannot be undone.</p>
          </div>
          <form action={deletePostAction}>
            <input type="hidden" name="id" value={post.id} />
            <SubmitButton variant="danger" pendingText="Deleting…">
              Delete post
            </SubmitButton>
          </form>
        </div>
      </div>
    </>
  );
}
