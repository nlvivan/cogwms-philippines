import { saveMemberAction } from "../../actions";
import type { Member } from "@/lib/content";
import { Card, Field, TextArea, LinkButton } from "../ui";
import SubmitButton from "../SubmitButton";

const ROLES = [
  "Member",
  "Pastor",
  "Elder",
  "Deacon",
  "Worship Team",
  "Usher",
  "Youth",
  "Sunday School",
];

export default function MemberForm({ member }: { member?: Member }) {
  return (
    <Card>
      <form action={saveMemberAction} className="space-y-5">
        {member && <input type="hidden" name="id" value={member.id} />}

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Full name"
            name="full_name"
            defaultValue={member?.full_name}
            required
          />
          <div>
            <label
              htmlFor="role"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Role / ministry
            </label>
            <input
              id="role"
              name="role"
              list="role-options"
              defaultValue={member?.role ?? ""}
              placeholder="Member"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 outline-none transition-colors focus:border-navy-deep"
            />
            <datalist id="role-options">
              {ROLES.map((r) => (
                <option key={r} value={r} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Email"
            name="email"
            type="email"
            defaultValue={member?.email}
            placeholder="name@example.com"
          />
          <Field
            label="Phone"
            name="phone"
            type="tel"
            defaultValue={member?.phone}
            placeholder="+63 9XX XXX XXXX"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Birthdate"
            name="birthdate"
            type="date"
            defaultValue={member?.birthdate}
          />
          <Field
            label="Date joined"
            name="joined_date"
            type="date"
            defaultValue={member?.joined_date}
          />
        </div>

        <Field label="Address" name="address" defaultValue={member?.address} />

        <TextArea
          label="Notes"
          name="notes"
          defaultValue={member?.notes}
          rows={3}
        />

        <label className="flex items-center gap-2.5 text-sm text-slate-700">
          <input
            type="checkbox"
            name="active"
            defaultChecked={member ? member.active === 1 : true}
            className="h-4 w-4 rounded border-slate-300"
          />
          Active member
        </label>

        <div className="flex items-center gap-3 pt-2">
          <SubmitButton>{member ? "Save changes" : "Add member"}</SubmitButton>
          <LinkButton href="/admin/members" variant="ghost">
            Cancel
          </LinkButton>
        </div>
      </form>
    </Card>
  );
}
