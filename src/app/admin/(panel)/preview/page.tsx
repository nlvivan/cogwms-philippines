import { PageHeader } from "../ui";
import PreviewFrame from "./PreviewFrame";

export const dynamic = "force-dynamic";

export default function PreviewPage() {
  return (
    <>
      <PageHeader
        title="Preview Website"
        subtitle="See your live homepage exactly as visitors do. Refresh after saving changes."
      />
      <PreviewFrame />
    </>
  );
}
