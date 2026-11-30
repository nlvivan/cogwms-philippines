import { PageHeader } from "../../ui";
import MemberForm from "../MemberForm";

export default function NewMember() {
  return (
    <>
      <PageHeader title="Add Member" subtitle="Add someone to your church directory." />
      <MemberForm />
    </>
  );
}
