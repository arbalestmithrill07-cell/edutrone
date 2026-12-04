import "server-only";
import { redirect } from "next/navigation";
import { getSession } from "./session";
import { homeFor, roleAccess } from "./demo";

/** Server-side role check for a dashboard area. Redirects if not allowed. */
export async function requireAccess(area: string) {
  const session = await getSession();
  if (!session) redirect("/login");
  if (!roleAccess[session.role].includes(area)) redirect(homeFor(session.role));
  return session;
}
