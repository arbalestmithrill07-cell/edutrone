import { Logo, PoweredByEvotrone } from "@/components/edutrone/logo";
import { ThemeToggle } from "@/components/edutrone/theme-provider";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-brand-gradient opacity-10 blur-3xl" />
      <header className="relative flex items-center justify-between p-5">
        <Logo />
        <ThemeToggle />
      </header>
      <main className="relative flex flex-1 items-center justify-center px-4 py-8">{children}</main>
      <footer className="relative flex justify-center p-6">
        <PoweredByEvotrone />
      </footer>
    </div>
  );
}
