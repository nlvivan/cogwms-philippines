import { PageHeader } from "../../ui";
import EventForm from "../EventForm";

export default function NewEvent() {
  return (
    <>
      <PageHeader title="New Event" subtitle="Add an upcoming service or gathering." />
      <EventForm />
    </>
  );
}
