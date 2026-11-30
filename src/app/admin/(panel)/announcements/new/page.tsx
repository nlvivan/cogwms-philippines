import { PageHeader } from "../../ui";
import AnnouncementForm from "../AnnouncementForm";

export default function NewAnnouncement() {
  return (
    <>
      <PageHeader title="New Announcement" subtitle="Post a short notice for visitors." />
      <AnnouncementForm />
    </>
  );
}
