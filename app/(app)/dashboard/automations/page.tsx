import { PageHeader } from "@/components/ui";
import { AutomationBuilder } from "@/components/edutrone/automation-builder";
import { automationRuns, automations } from "@/lib/mock-data";
import { requireAccess } from "@/lib/auth/guard";

export const metadata = { title: "Automations" };

export default async function AutomationsPage() {
  await requireAccess("automations");
  return (
    <>
      <PageHeader title="Automations" description="Trigger → conditions → actions. Templates for common school workflows are pre-installed." />
      <AutomationBuilder initial={automations} runs={[...automationRuns]} />
    </>
  );
}
