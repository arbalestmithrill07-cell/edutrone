import { ArrowRight, BookOpen, HeartHandshake, School, ShieldCheck, UserRound } from "lucide-react";
import { demoUsers, roles } from "@/lib/auth/demo";
import { signInAsRole } from "@/lib/auth/actions";

const icons = { admin: ShieldCheck, teacher: School, counselor: HeartHandshake, student: BookOpen, guardian: UserRound };

export function DemoRolePicker() {
  return (
    <div className="grid gap-2">
      {roles.map((role) => {
        const u = demoUsers[role];
        const Icon = icons[role];
        return (
          <form key={role} action={signInAsRole}>
            <input type="hidden" name="role" value={role} />
            <button
              type="submit"
              className="group flex w-full items-center gap-3 rounded-xl border border-border bg-background p-3 text-left hover:border-primary hover:bg-surface-2"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary-text">
                <Icon className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-medium">
                  {u.title} <span className="font-normal text-muted">· {u.name}</span>
                </span>
                <span className="block text-xs text-muted">{u.description}</span>
              </span>
              <ArrowRight className="size-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-foreground" />
            </button>
          </form>
        );
      })}
    </div>
  );
}
