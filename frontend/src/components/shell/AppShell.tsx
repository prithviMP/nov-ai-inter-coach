import { AppHeader } from "@/components/shell/AppHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface antialiased">
      <AppHeader />
      {children}
    </div>
  );
}
