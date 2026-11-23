import { NavItem } from "./NavItem";
import { ProfileMenu } from "./ProfileMenu";

const workspace = ["Home", "Dashboard", "Well-Architected", "Cluster", "Library"];
const manage = ["Service On-Demand", "AWS Programs", "Users"];

function Sidebar() {
  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col border-r border-line bg-fill p-4">
      <div className="mb-6 flex items-center justify-between">
        <span className="rounded-md border border-dashed border-fg/40 px-6 py-1 text-xs text-muted">LOGO</span>
        <button className="grid size-7 place-items-center rounded-full border border-line text-xs">«</button>
      </div>
      <p className="mb-2 px-3 text-xs tracking-widest text-muted">WORKSPACE</p>
      {workspace.map((l) => <NavItem key={l} label={l} />)}
      <p className="mt-5 mb-2 px-3 text-xs tracking-widest text-muted">MANAGE</p>
      {manage.map((l) => <NavItem key={l} label={l} />)}

      <div className="mt-auto space-y-3">
        <div className="rounded-xl border border-line bg-bg p-3">
          <p className="text-sm font-medium">Ask Tevi</p>
          <p className="mb-2 text-xs text-muted">Ask anything about your cloud.</p>
          <button className="w-full rounded-md border border-line py-1.5 text-xs">Open ⌘K</button>
        </div>
        <NavItem label="Organization" round />
        <NavItem label="Support" round />
      </div>
    </aside>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg px-8 py-3">
      <div className="flex items-center gap-4 rounded-xl bg-fg px-3 py-2 text-bg">
        <span className="grid size-8 place-items-center rounded-md bg-bg text-xs font-medium text-fg">AP</span>
        <div>
          <p className="text-sm font-medium">Acme Prod</p>
          <p className="text-xs opacity-70">Admin · 4821…9902 · 3 more accounts</p>
        </div>
        <div className="border-l border-bg/30 pl-4 text-xs opacity-70">
          <p>●●●●●●</p>
          <p>All 6 regions</p>
        </div>
        <button className="rounded-md border border-bg/30 px-2 py-1 text-xs">Switch ⌘J</button>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-line px-2 py-1.5">
          {["TM", "SD", "+2"].map((a) => (
            <span key={a} className="grid size-7 place-items-center rounded-full border border-line bg-fill text-[0.625rem]">{a}</span>
          ))}
          <span className="text-xs text-muted">4 on this account</span>
          <button className="rounded-md bg-fg px-3 py-1.5 text-xs font-medium text-bg">Invite</button>
        </div>
        <button className="grid size-9 place-items-center rounded-xl border border-line text-sm">🔔</button>
        <ProfileMenu />
      </div>
    </header>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="min-w-0 flex-1 bg-fill/50">
        <TopBar />
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
