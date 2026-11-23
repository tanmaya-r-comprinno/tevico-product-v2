const card = "rounded-2xl border border-line bg-bg";
const label = "text-xs tracking-widest text-muted";
const btnSolid = "rounded-md bg-fg px-3 py-1.5 text-xs font-medium text-bg";
const btnGhost = "rounded-md border border-line px-3 py-1.5 text-xs";

const prompts = ["Why did EC2 go up?", "Open last WA review", "Show critical findings", "Compare accounts"];

const actions = [
  { tag: "SECURITY · URGENT", title: "2 S3 buckets became public last night", body: "Opened by role deploy-bot at 02:14. Tevi can close them and keep a log.", cta: "Review and fix", urgent: true },
  { tag: "SAVINGS", title: "$[2.4k]/mo waiting in idle resources", body: "14 resources, all in Acme Dev. Low risk to act.", cta: "See the list" },
  { tag: "WELL-ARCHITECTED", title: "Your review is 80% done", body: "6 questions left in Reliability. Picks up where you stopped.", cta: "Continue" },
];

const spaces = [
  { name: "Well-Architected", status: "Score 78 · 1 review open" },
  { name: "Cluster", status: "3 clusters healthy", dim: true },
  { name: "Library", status: "12 reports · 2 new", dim: true },
  { name: "Security", status: "2 critical findings" },
  { name: "Compliance", status: "CIS 91% · SOC 2 84%" },
  { name: "Tevi Insights", status: "5 new insights" },
];

const steps = [
  { name: "Connect AWS", done: true },
  { name: "Cost report", done: true },
  { name: "Regions", done: true },
  { name: "Cluster" },
  { name: "Invite team" },
];

const accounts = [
  { id: "AP", name: "Acme Prod", meta: "Admin · 6 regions", current: true },
  { id: "AS", name: "Acme Staging", meta: "Editor · 2 regions" },
  { id: "AD", name: "Acme Dev", meta: "Viewer · 1 region" },
  { id: "AL", name: "Acme Logs", meta: "Viewer · 1 region" },
];

function SpaceCard({ name, status, dim }: { name: string; status: string; dim?: boolean }) {
  return (
    <div className={`${card} flex flex-col justify-between gap-6 p-4`}>
      <div className="flex justify-between text-base">
        <span>{name}</span>
        <span className="text-muted">↗</span>
      </div>
      <p className="flex items-center gap-2 text-xs text-muted">
        <span className={`size-1.5 rounded-full ${dim ? "bg-line" : "bg-fg"}`} />
        {status}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Greeting + agent prompt */}
      <section className="space-y-4">
        <p className={label}>WED, 18 NOV · 09:40 IST</p>
        <h1 className="text-3xl font-medium">
          Morning, Tanmaya. <span className="text-muted">3 things need you.</span>
        </h1>
        <div className="flex max-w-xl items-center gap-3 rounded-xl border border-line bg-bg px-3 py-2">
          <span className="size-5 rounded-full border border-fg/40" />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Ask anything, or say where you want to go…" />
          <button className="grid size-8 place-items-center rounded-md bg-fill text-xs">🎙︎</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {prompts.map((p) => (
            <button key={p} className="rounded-full border border-line bg-bg px-3 py-1 text-xs">{p}</button>
          ))}
        </div>
      </section>

      {/* Action cards */}
      <section className="grid gap-4 md:grid-cols-3">
        {actions.map((a) => (
          <div key={a.tag} className={`space-y-2 rounded-2xl border p-4 ${a.urgent ? "border-fg bg-fg text-bg" : "border-line bg-bg"}`}>
            <p className={`text-xs tracking-widest ${a.urgent ? "opacity-70" : "text-muted"}`}>{a.tag}</p>
            <p className="text-base font-medium">{a.title}</p>
            <p className={`text-xs ${a.urgent ? "opacity-70" : "text-muted"}`}>{a.body}</p>
            <div className="flex gap-2 pt-1">
              <button className={a.urgent ? "rounded-md bg-bg px-3 py-1.5 text-xs font-medium text-fg" : btnSolid}>{a.cta}</button>
              <button className={a.urgent ? "rounded-md border border-bg/30 px-3 py-1.5 text-xs" : btnGhost}>Later</button>
            </div>
          </div>
        ))}
      </section>

      {/* Spaces */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-medium">Your spaces</h2>
          <span className="text-xs text-muted">Live status, one click in</span>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <div className={`${card} space-y-2 p-4 md:col-span-2 md:row-span-2`}>
            <p className={label}>DASHBOARD</p>
            <p className="text-2xl">$[48.2k] <span className="text-sm text-muted">this month</span></p>
            <p className="text-xs">On track. 4% under forecast.</p>
            <div className="grid h-24 place-items-center rounded-lg border border-line text-xs text-muted">sparkline · 30 days</div>
          </div>
          {spaces.map((s) => <SpaceCard key={s.name} {...s} />)}
        </div>
      </section>

      {/* Coverage + accounts */}
      <section className="grid gap-4 md:grid-cols-[3fr_2fr]">
        <div className="space-y-6 rounded-2xl bg-line/50 p-5">
          <div className="flex justify-between">
            <h2 className="text-lg font-medium">You’re 2 steps from full coverage</h2>
            <span className="text-xs text-muted">~6 min left</span>
          </div>
          <ol className="flex">
            {steps.map((s, i) => (
              <li key={s.name} className="flex flex-1 flex-col gap-2 last:flex-none">
                <div className="flex items-center">
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full border-2 border-fg text-[0.625rem] ${s.done ? "bg-fg text-bg" : "bg-bg"}`}>
                    {s.done && "✓"}
                  </span>
                  {i < steps.length - 1 && <span className={`h-0.5 flex-1 ${s.done ? "bg-fg" : "bg-muted/40"}`} />}
                </div>
                <span className={`text-xs ${s.done ? "" : "font-medium"}`}>{s.name}</span>
              </li>
            ))}
          </ol>
          <button className={btnSolid}>Connect your cluster →</button>
        </div>

        <div className={`${card} space-y-2 p-4`}>
          <div className="mb-2 flex justify-between">
            <h2 className="text-lg font-medium">Switch account</h2>
            <span className="text-xs text-muted">4 you can access</span>
          </div>
          {accounts.map((a) => (
            <button key={a.id} className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left ${a.current ? "border-muted/40 bg-fill" : "border-line"}`}>
              <span className="grid size-7 place-items-center rounded-md bg-line/60 text-[0.625rem]">{a.id}</span>
              <span className="flex-1">
                <span className="block text-sm">{a.name}</span>
                <span className="block text-xs text-muted">{a.meta}</span>
              </span>
              {a.current && <span className="text-xs text-muted">Current</span>}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
