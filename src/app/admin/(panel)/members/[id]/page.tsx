import { notFound } from "next/navigation";
import { getMember } from "@/lib/content";
import {
  deleteMemberAction,
  approveMemberAction,
  rejectMemberAction,
} from "../../../actions";
import { PageHeader } from "../../ui";
import SubmitButton from "../../SubmitButton";
import MemberForm from "../MemberForm";

export const dynamic = "force-dynamic";

export default async function EditMember({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = await getMember(Number(id));
  if (!member) notFound();

  return (
    <>
      <PageHeader title="Edit Member" subtitle={member.full_name} />

      {member.status === "pending" && (
        <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium text-amber-900">
                New membership registration
              </p>
              <p className="text-sm text-amber-700">
                This person signed up through the website. Approve to add them as
                an active member, or reject the request.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <form action={approveMemberAction}>
                <input type="hidden" name="id" value={member.id} />
                <SubmitButton pendingText="Approving…">Approve</SubmitButton>
              </form>
              <form action={rejectMemberAction}>
                <input type="hidden" name="id" value={member.id} />
                <button
                  type="submit"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  Reject
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {member.status === "rejected" && (
        <div className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-600">
              This registration was rejected.
            </p>
            <form action={approveMemberAction}>
              <input type="hidden" name="id" value={member.id} />
              <button
                type="submit"
                className="rounded-lg bg-green-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-green-700"
              >
                Approve instead
              </button>
            </form>
          </div>
        </div>
      )}

      <MemberForm member={member} />

      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-medium text-red-800">Remove this member</p>
            <p className="text-sm text-red-600">This cannot be undone.</p>
          </div>
          <form action={deleteMemberAction}>
            <input type="hidden" name="id" value={member.id} />
            <SubmitButton variant="danger" pendingText="Removing…">
              Remove member
            </SubmitButton>
          </form>
        </div>
      </div>
    </>
  );
}
