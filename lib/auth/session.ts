import "server-only";
import { cookies } from "next/headers";
import { DEMO_COOKIE, demoUsers, isRole } from "./demo";

export async function getSession() {
  const store = await cookies();
  const role = store.get(DEMO_COOKIE)?.value;
  if (!isRole(role)) return null;
  return { role, ...demoUsers[role] };
}

export type Session = NonNullable<Awaited<ReturnType<typeof getSession>>>;
