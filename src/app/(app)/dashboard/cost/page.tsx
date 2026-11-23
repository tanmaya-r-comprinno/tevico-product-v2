const card = "rounded-2xl border border-line bg-bg";
const label = "text-xs tracking-widest text-muted";
const btnSolid = "rounded-md bg-fg px-3 py-1.5 text-xs font-medium text-bg";
const btnGhost = "rounded-md border border-line bg-bg px-3 py-1.5 text-xs";
const link = "text-xs font-medium underline underline-offset-4";

const tabs = ["Cost", "Security", "Inventory", "Reliability"];

const alerts = [
  { tag: "ERROR", title: "CloudFormation stack is out of date", body: "Some features may not load", cta: "Update stack →", dark: true },
  { tag: "ERROR", title: "Bedrock usage data is missing", body: "Invocations and tokens show 0", cta: "Turn on logging →", dark: true },
  { tag: "BREAKOUT", title: "comprinno-devops up 147%", body: "$22.65 → $55.87 vs last month", cta: "See account →" },
  { tag: "BREAKOUT", title: "Bedrock spiked on 16 Nov", body: "Highest day this month", cta: "See spike →" },
  { tag: "BURNING", title: "97% of EC2 is On-Demand", body: "$1.13K at full price", cta: "See plans →" },
];

const movers = [
  { kind: "Service", name: "Amazon EC2", delta: "+$236", pct: "+26%", note: "Biggest jump in dollars, by far" },
  { kind: "Account", name: "comprinno-devops", delta: "+$33", pct: "+147%", note: "Smallest account, fastest climb" },
  { kind: "Service", name: "Amazon RDS", delta: "+$37", pct: "+42%", note: "Up 42% on a small base. Worth a look" },
];

const breakdown = [
  { name: "Amazon EC2", share: "28%", vs: "+26%", mtd: "$1.16K", sw: "bg-fg" },
  { name: "Amazon QuickSight", share: "11%", vs: "+3%", mtd: "$466", sw: "bg-muted" },
  { name: "Amazon Q", share: "7%", vs: "—", mtd: "$281", sw: "bg-muted/50" },
  { name: "Amazon VPC", share: "6%", vs: "—", mtd: "$254", sw: "bg-line" },
  { name: "Everything else · 77 services", share: "48%", vs: "+2%", mtd: "$1.92K", sw: "border border-line" },
];

const wins = [
  { big: "51%", title: "Rightsize 5 EC2 instances", body: "Your top pick alone saves $9.68 a month.", cta: "Review 5 →", dark: true },
  { big: "97%", title: "of EC2 runs On-Demand", body: "Zero Reserved coverage. You are paying full price.", cta: "See plan options →" },
  { big: "76%", title: "of resources have no tags", body: "$1.37K this month with nobody's name on it.", cta: "Fix tags →" },
  { big: "5", title: "accounts are holding public IPs", body: "AWS bills every public IPv4 address by the hour.", cta: "Check IPs →" },
];

const deeper = [
  { name: "AI Workloads", value: "$890", sub: "21.8% of spend", note: "Bedrock models, tokens, run rate" },
  { name: "Compute", value: "$1.16K", sub: "+26%", note: "EC2 by account, family, CPU, Spot" },
  { name: "Storage", value: "$339", note: "S3 classes, EBS volume types" },
  { name: "Database", value: "$145", note: "RDS and ElastiCache" },
  { name: "Network", value: "Trend", note: "Usage, inter-region and global transfer" },
  { name: "Analytics", value: "Split", note: "Athena and Glue by account" },
  { name: "Governance", value: "Trend", note: "AWS Config by account" },
  { name: "Invoices", value: "$6.6K", sub: "Oct", note: "Aug to Oct trend" },
];

// Placeholder stacked bars: 18 actual days + 12 forecast days.
const bars = [72, 88, 66, 75, 77, 61, 63, 82, 70, 64, 76, 61, 68, 70, 73, 66, 61, 60];

function SectionHead({ title, sub, action }: { title: string; sub: string; action?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between">
      <div>
        <h2 className="text-lg font-medium">{title}</h2>
        <p className="text-xs text-muted">{sub}</p>
      </div>
      {action && <a className={link}>{action}</a>}
    </div>
  );
}

function Segmented({ items, active }: { items: string[]; active: string }) {
  return (
    <div className="flex rounded-lg bg-fill p-1">
      {items.map((t) => (
        <button key={t} className={`rounded-md px-3 py-1 text-xs ${t === active ? "bg-bg font-medium shadow-sm" : "text-muted"}`}>{t}</button>
      ))}
    </div>
  );
}

export default function CostPage() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-medium">Cost</h1>
          <Segmented items={tabs} active="Cost" />
        </div>
        <div className="flex gap-2">
          <button className={btnGhost}>November · MTD ▾</button>
          <button className={btnGhost}>↓</button>
        </div>
      </div>

      {/* Needs attention */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-medium">6 things need you</h2>
          <span className="rounded-full bg-fg px-2 py-0.5 text-xs text-bg">2 errors</span>
          <span className="rounded-full border border-line px-2 py-0.5 text-xs">2 breakouts</span>
          <span className="rounded-full border border-line px-2 py-0.5 text-xs">2 burning cost</span>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {alerts.map((a) => (
            <div key={a.title} className={`min-w-64 flex-1 space-y-1 rounded-xl border p-3 ${a.dark ? "border-fg bg-fg text-bg" : "border-line bg-bg"}`}>
              <p className={`text-xs tracking-widest ${a.dark ? "opacity-60" : "text-muted"}`}>{a.tag}</p>
              <p className="text-sm font-medium">{a.title}</p>
              <p className={`text-xs ${a.dark ? "opacity-70" : "text-muted"}`}>{a.body}</p>
              <p className="pt-1 text-xs font-medium">{a.cta}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Spend hero + Tevi read */}
      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6 rounded-2xl bg-fg p-6 text-bg">
          <div className="flex justify-between text-xs tracking-widest opacity-60">
            <span>SPENT SO FAR IN NOVEMBER · AMORTIZED</span>
            <span>Day 18 of 30</span>
          </div>
          <div className="flex items-end gap-6">
            <p className="text-6xl font-medium tracking-tight">$4.08K</p>
            <div className="pb-1 text-sm">
              <p>On pace for <span className="font-bold">$6.94K</span></p>
              <p className="text-xs opacity-60">That's $340 above October's $6.6K</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="relative h-2 rounded-full bg-bg/20">
              <div className="h-full w-[59%] rounded-full bg-bg" />
              <span className="absolute top-[-4px] left-[95%] h-4 w-0.5 bg-bg" />
            </div>
            <div className="flex justify-between text-xs opacity-60">
              <span>Spent $4.08K</span><span>Forecast $6.94K</span><span>Last month $6.6K</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-2xl bg-line/50 p-6">
          <div className="space-y-2">
            <p className="text-xs font-medium">✦ Tevi's read</p>
            <p className="text-xl">November will close about $340 above October. EC2 is doing most of the climbing.</p>
          </div>
          <div className="flex gap-2">
            <button className={btnSolid}>Show me why</button>
            <button className={btnGhost}>Ask something else</button>
          </div>
        </div>
      </section>

      {/* Movers */}
      <section>
        <SectionHead title="What moved the needle" sub="Same 18 days, this month against last. Tap one to see what is behind it." action="See full comparison →" />
        <div className="grid gap-4 md:grid-cols-3">
          {movers.map((m) => (
            <div key={m.name} className={`${card} space-y-3 p-4`}>
              <div className="flex justify-between">
                <span className="rounded-md bg-fill px-2 py-0.5 text-xs">{m.kind}</span>
                <span className="grid size-6 place-items-center rounded-md bg-fg text-xs text-bg">↑</span>
              </div>
              <p className="text-base font-medium">{m.name}</p>
              <p className="text-2xl">{m.delta} <span className="text-xs text-muted">{m.pct} vs Oct 1–18</span></p>
              <p className="text-xs text-muted">{m.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chart */}
      <section className={`${card} p-5`}>
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-medium">Where every dollar lands</h2>
            <p className="text-xs text-muted">One picture. Four lenses. Switch without losing your place.</p>
          </div>
          <div className="flex gap-2">
            <Segmented items={["Service", "Account", "Region", "AI vs rest"]} active="Service" />
            <Segmented items={["Daily", "Monthly"]} active="Daily" />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div>
            <div className="flex h-48 gap-2">
              <div className="flex flex-col justify-between text-xs text-muted">
                <span>$300</span><span>$200</span><span>$100</span><span>$0</span>
              </div>
              <div className="relative flex flex-1 items-end gap-1 border-b border-line">
                <span className="absolute top-[27%] right-0 left-0 border-t border-dashed border-muted/50" />
                <span className="absolute top-[22%] right-0 text-xs text-muted">Avg $220/day</span>
                {bars.map((h, i) => (
                  <div key={i} className="flex flex-1 flex-col" style={{ height: `${h}%` }}>
                    <div className="flex-[2] bg-line" />
                    <div className="flex-[2] bg-muted/50" />
                    <div className="flex-[2] bg-muted" />
                    <div className="flex-[5] bg-fg" />
                  </div>
                ))}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={`f${i}`} className="h-[73%] flex-1 border border-dashed border-muted/50" />
                ))}
              </div>
            </div>
            <div className="mt-1 flex justify-between pl-10 text-xs text-muted">
              <span>1 Nov</span><span>Today · 18 Nov</span><span>30 Nov</span>
            </div>
            <p className="mt-2 text-xs text-muted">Solid = actual, dashed = forecast. Last 2 days may still be updating.</p>
          </div>
          <table className="h-fit w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="pb-2 font-normal">Top 4 + the rest</th>
                <th className="pb-2 text-right font-normal">Share</th>
                <th className="pb-2 text-right font-normal">vs Oct</th>
                <th className="pb-2 text-right font-normal">MTD</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {breakdown.map((b) => (
                <tr key={b.name} className="border-t border-line">
                  <td className="py-2.5"><span className={`mr-2 inline-block size-2.5 rounded-sm align-middle ${b.sw}`} />{b.name}</td>
                  <td className="text-right text-xs text-muted">{b.share}</td>
                  <td className="text-right text-xs text-muted">{b.vs}</td>
                  <td className="text-right font-medium">{b.mtd}</td>
                  <td className="pl-2 text-right text-muted">›</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Money on the table */}
      <section>
        <SectionHead title="Money on the table" sub="Biggest wins first. Each one is a single click away." action="All recommendations →" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {wins.map((w) => (
            <div key={w.title} className={`space-y-2 rounded-2xl border p-4 ${w.dark ? "border-fg bg-fg text-bg" : "border-line bg-bg"}`}>
              <p className="text-3xl font-medium">{w.big}</p>
              <p className="text-sm font-medium">{w.title}</p>
              <p className={`text-xs ${w.dark ? "opacity-70" : "text-muted"}`}>{w.body}</p>
              <button className={`mt-2 rounded-md border px-3 py-1.5 text-xs ${w.dark ? "border-bg bg-bg text-fg" : "border-fg"}`}>{w.cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* Dig deeper */}
      <section>
        <SectionHead title="Dig deeper" sub="Every chart from today's page lives here. Nothing lost, just out of your way." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {deeper.map((d) => (
            <div key={d.name} className={`${card} space-y-2 p-4`}>
              <div className="flex justify-between text-sm font-medium">
                <span>{d.name}</span><span className="text-muted">↗</span>
              </div>
              <p className="text-2xl">{d.value} {d.sub && <span className="text-xs text-muted">{d.sub}</span>}</p>
              <div className="h-7 rounded-md border border-line" />
              <p className="text-xs text-muted">{d.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
