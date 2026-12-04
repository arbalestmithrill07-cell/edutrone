import { PageHeader } from "@/components/ui";
import { EnrollmentBoard } from "@/components/edutrone/enrollment-board";
import { applications } from "@/lib/mock-data";
import { requireAccess } from "@/lib/auth/guard";

export const metadata = { title: "Enrollment" };

export default async function EnrollmentPage() {
  const session = await requireAccess("enrollment");
  return (
    <>
      <PageHeader title="Enrollment" description="Move applicants through the pipeline, track documents and set up tuition." />
      <EnrollmentBoard initial={applications} canEdit={session.role === "admin" || session.role === "counselor"} />
    </>
  );
}
