import { cache } from "react";
import { auth } from "@/auth";
import { redirect } from "@/i18n/navigation";

// Layouts and pages can render concurrently. Both need the localized redirect.
export const requireUserId = cache(async (locale: string) => {
  const session = await auth();
  if (!session?.user?.id) return redirect({ href: "/signin", locale });
  return session.user.id;
});
