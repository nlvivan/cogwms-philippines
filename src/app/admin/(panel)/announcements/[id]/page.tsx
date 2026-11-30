import { notFound } from "next/navigation";
import { getAnnouncement } from "@/lib/content";
import { deleteAnnouncementAction } from "../../../actions";
import { PageHeader } from "../../ui";
import SubmitButton from "../../SubmitButton";
import AnnouncementForm from "../AnnouncementForm";

export const dynamic = "force-dynamic";

export default async function EditAnnouncement({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const announcement = await getAnnouncement(Number(id));
  if (!announcement) notFound();

  return (
    <>
      <PageHeader title="Edit Announcement" subtitle={announcement.tag} />
      <AnnouncementForm announcement={announcement} />

      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium text-red-800">Delete this announcement</p>
            <p className="text-sm text-red-600">This cannot be undone.</p>
          </div>
          <form action={deleteAnnouncementAction}>
            <input type="hidden" name="id" value={announcement.id} />
            <SubmitButton variant="danger" pendingText="Deleting…">
              Delete announcement
            </SubmitButton>
          </form>
        </div>
      </div>
    </>
  );
}
