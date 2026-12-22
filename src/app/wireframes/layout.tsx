import Sidebar from "@/wireframes/Sidebar";

export default function WireframesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-zinc-50 font-[family-name:var(--font-poppins)] text-zinc-900">
      <aside className="hidden w-72 shrink-0 border-r border-zinc-200 bg-white md:block">
        <Sidebar />
      </aside>
      <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
