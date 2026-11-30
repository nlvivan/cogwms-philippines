import { notFound } from "next/navigation";
import { getEvent } from "@/lib/content";
import { deleteEventAction } from "../../../actions";
import { PageHeader } from "../../ui";
import SubmitButton from "../../SubmitButton";
import EventForm from "../EventForm";

export const dynamic = "force-dynamic";

export default async function EditEvent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEvent(Number(id));
  if (!event) notFound();

  return (
    <>
      <PageHeader title="Edit Event" subtitle={event.title} />
      <EventForm event={event} />

      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium text-red-800">Delete this event</p>
            <p className="text-sm text-red-600">This cannot be undone.</p>
          </div>
          <form action={deleteEventAction}>
            <input type="hidden" name="id" value={event.id} />
            <SubmitButton variant="danger" pendingText="Deleting…">
              Delete event
            </SubmitButton>
          </form>
        </div>
      </div>
    </>
  );
}
