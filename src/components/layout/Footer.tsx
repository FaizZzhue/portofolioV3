import { PROFILE } from "@/constants/profile";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-xs text-text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {PROFILE.fullName} ({PROFILE.handle}).
        </p>
        <p>Built with Next.js, TypeScript & Tailwind CSS.</p>
      </div>
    </footer>
  );
}
