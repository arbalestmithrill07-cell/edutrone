import { PageHeader } from "@/components/ui";
import { AITools } from "@/components/edutrone/ai-tools";
import { requireAccess } from "@/lib/auth/guard";
import { students } from "@/lib/mock-data";

export const metadata = { title: "AI Tools" };

export default async function AIToolsPage({ searchParams }: { searchParams: Promise<{ tool?: string }> }) {
  await requireAccess("ai-tools");
  const { tool } = await searchParams;
  return (
    <>
      <PageHeader
        title="AI Tools"
        description="Generate teaching materials and draft family communication. Nothing is sent without staff review."
      />
      <AITools initialTool={tool} studentNames={students.slice(0, 30).map((s) => s.name)} />
    </>
  );
}
