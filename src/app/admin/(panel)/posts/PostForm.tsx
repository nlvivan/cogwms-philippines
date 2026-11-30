import { savePostAction } from "../../actions";
import type { Post } from "@/lib/content";
import { Card, Field, TextArea, PublishedCheckbox, LinkButton } from "../ui";
import SubmitButton from "../SubmitButton";

export default function PostForm({ post }: { post?: Post }) {
  return (
    <Card>
      <form action={savePostAction} className="space-y-5">
        {post && <input type="hidden" name="id" value={post.id} />}

        <Field label="Title" name="title" defaultValue={post?.title} required />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Date label"
            name="date_label"
            defaultValue={post?.date_label}
            placeholder="November 26, 2025"
            hint="Shown on the card. Free text."
          />
          <Field
            label="Bible verse (optional)"
            name="verse"
            defaultValue={post?.verse}
            placeholder="Romans 14:8"
          />
        </div>

        <TextArea label="Body" name="body" defaultValue={post?.body} rows={6} required />

        <PublishedCheckbox defaultChecked={post ? post.published === 1 : true} />

        <div className="flex items-center gap-3 pt-2">
          <SubmitButton>{post ? "Save changes" : "Create post"}</SubmitButton>
          <LinkButton href="/admin/posts" variant="ghost">
            Cancel
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
