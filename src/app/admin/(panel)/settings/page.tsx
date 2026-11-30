import { currentAdmin } from "@/lib/auth";
import { PageHeader, Card } from "../ui";
import ChangePasswordForm from "./ChangePasswordForm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const admin = await currentAdmin();

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your admin account." />

      <Card>
        <div className="mb-5 border-b border-slate-100 pb-4">
          <p className="text-sm text-slate-500">Signed in as</p>
          <p className="font-heading text-lg text-slate-900">{admin}</p>
        </div>
        <h2 className="mb-4 font-heading text-lg text-slate-900">
          Change password
        </h2>
        <ChangePasswordForm />
      </Card>
    </>
  );
}
