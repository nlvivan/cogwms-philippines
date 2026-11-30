import { saveAnnouncementAction } from "../../actions";
import type { Announcement } from "@/lib/content";
import { Card, TextArea, PublishedCheckbox, LinkButton } from "../ui";
import SubmitButton from "../SubmitButton";

const SUGGESTED = ["Prayer", "Fellowship", "Serve", "Visitors"];

export default function AnnouncementForm({
  announcement,
}: {
  announcement?: Announcement;
}) {
  return (
    <Card>
      <form action={saveAnnouncementAction} className="space-y-5">
        {announcement && <input type="hidden" name="id" value={announcement.id} />}

        <div>
          <label
            htmlFor="tag"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Tag <span className="text-red-500">*</span>
          </label>
          <input
            id="tag"
            name="tag"
            list="tag-options"
            defaultValue={announcement?.tag ?? ""}
            required
            placeholder="Prayer"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 outline-none transition-colors focus:border-navy-deep"
          />
          <datalist id="tag-options">
            {SUGGESTED.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
          <p className="mt-1 text-xs text-slate-400">
            Prayer, Fellowship, Serve, and Visitors get matching icons; other
            tags use a default icon.
          </p>
        </div>

        <TextArea
          label="Message"
          name="text"
          defaultValue={announcement?.text}
          rows={4}
          required
        />

        <PublishedCheckbox
          defaultChecked={announcement ? announcement.published === 1 : true}
        />

        <div className="flex items-center gap-3 pt-2">
          <SubmitButton>
            {announcement ? "Save changes" : "Create announcement"}
          </SubmitButton>
          <LinkButton href="/admin/announcements" variant="ghost">
            Cancel
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
