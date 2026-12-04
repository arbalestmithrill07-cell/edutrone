"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE, homeFor, isRole } from "./demo";

export async function signInAsRole(formData: FormData) {
  const role = formData.get("role");
  if (!isRole(role)) redirect("/login?error=role");
  const store = await cookies();
  store.set(DEMO_COOKIE, role, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect(homeFor(role));
}

export async function signOut() {
  const store = await cookies();
  store.delete(DEMO_COOKIE);
  redirect("/login");
}
