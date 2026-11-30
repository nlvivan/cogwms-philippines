import { saveEventAction } from "../../actions";
import type { EventRow } from "@/lib/content";
import { Card, Field, PublishedCheckbox, LinkButton } from "../ui";
import SubmitButton from "../SubmitButton";

export default function EventForm({ event }: { event?: EventRow }) {
  return (
    <Card>
      <form action={saveEventAction} className="space-y-5">
        {event && <input type="hidden" name="id" value={event.id} />}

        <Field label="Event name" name="title" defaultValue={event?.title} required />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Date"
            name="event_date"
            type="date"
            defaultValue={event?.event_date}
            required
            hint="The date badge is built from this."
          />
          <Field
            label="Time"
            name="time_label"
            defaultValue={event?.time_label}
            placeholder="9:00 AM"
          />
        </div>

        <Field
          label="Location / note"
          name="place"
          defaultValue={event?.place}
          placeholder="Main Sanctuary"
        />

        <PublishedCheckbox defaultChecked={event ? event.published === 1 : true} />

        <div className="flex items-center gap-3 pt-2">
          <SubmitButton>{event ? "Save changes" : "Create event"}</SubmitButton>
          <LinkButton href="/admin/events" variant="ghost">
            Cancel
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
