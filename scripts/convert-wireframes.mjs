// Converts the Design canvas export (project/*.dc.html + canvas.json) into
// plain static HTML under public/wireframes and a manifest for the viewer.
// Usage: node scripts/convert-wireframes.mjs <path-to-project-folder>
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("pass the project folder");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const outDir = path.join(root, "public", "wireframes");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const canvas = JSON.parse(fs.readFileSync(path.join(src, "canvas.json"), "utf8"));
const pages = canvas.pages ?? [];
const firstPage = pages[0]?.id;
const stem = (f) => f.replace(/\.dc\.html$/, "");
// Planning pages left out of the site.
const HIDDEN_PAGES = new Set(["page-overview", "page-features", "page-timeline"]);
const available = new Set(
  fs.readdirSync(src).filter(
    (f) =>
      f.endsWith(".dc.html") &&
      canvas.boards[f] &&
      !HIDDEN_PAGES.has(canvas.boards[f].page ?? firstPage),
  ),
);

function convert(file) {
  const html = fs.readFileSync(path.join(src, file), "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] ?? stem(file);
  const lang = (html.match(/<html[^>]*lang="([^"]+)"/) || [])[1] ?? "en";
  const dc = (html.match(/<x-dc>([\s\S]*?)<\/x-dc>/) || [])[1] ?? "";
  const helmet = (dc.match(/<helmet>([\s\S]*?)<\/helmet>/) || [])[1] ?? "";
  let body = dc.replace(/<helmet>[\s\S]*?<\/helmet>/, "").trim();
  // Links between artboards open in the viewer (top window keeps the flow nav in sync).
  body = body.replace(/href="([A-Za-z0-9_.-]+)\.dc\.html(#[^"]*)?"/g, (m, name) =>
    available.has(`${name}.dc.html`)
      ? `href="/wireframes/${name}" target="_top"`
      : `href="#" data-missing="${name}"`,
  );
  // Wireframes only: fields can't take input, and nothing looks like a live password form.
  body = body.replace(/type="password"/g, 'type="text"');
  body = body.replace(/<(input|textarea|select)\b/g, '<$1 disabled autocomplete="off"');
  body = body.replace(/<form\b/g, '<form onsubmit="return false"');
  // Plain "#" links shouldn't jump the iframe to top.
  body = body.replace(/href="#"(?! data-missing)/g, 'href="#" onclick="return false"');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
${helmet.trim()}
</head>
<body>
<div role="note" style="position:sticky;top:0;z-index:2147483647;background:#fef3c7;color:#78350f;border-bottom:1px solid #f59e0b;font:600 12px/16px system-ui,sans-serif;padding:6px 12px;text-align:center">WIREFRAME MOCKUP · design prototype only, not a real Tevico page · do not enter any real information</div>
${body}
</body>
</html>
`;
}

// Flow rows: title notes per page, sorted by y.
const rowsByPage = {};
for (const [id, n] of Object.entries(canvas.notes ?? {})) {
  if (n.kind !== "title1") continue;
  const pg = n.page ?? firstPage;
  (rowsByPage[pg] ??= []).push({ id, y: n.y, x: n.x, text: n.text });
}
for (const r of Object.values(rowsByPage)) r.sort((a, b) => a.y - b.y);

const stickies = {};
for (const [id, n] of Object.entries(canvas.notes ?? {})) {
  if (n.kind || !n.text) continue;
  const pg = n.page ?? firstPage;
  (stickies[pg] ??= []).push({ id, y: n.y, x: n.x, text: n.text });
}
for (const s of Object.values(stickies)) s.sort((a, b) => a.y - b.y || a.x - b.x);

const boards = [];
for (const file of available) {
  const b = canvas.boards[file];
  fs.writeFileSync(path.join(outDir, `${stem(file)}.html`), convert(file));
  boards.push({
    id: stem(file),
    title: b.title ?? stem(file),
    page: b.page ?? firstPage,
    x: b.x, y: b.y, w: b.w, h: b.h,
    fill: b.expand === "fill",
  });
}

const manifest = {
  title: canvas.title ?? "Tevico wireframes",
  pages: pages.map((p) => {
    const rows = rowsByPage[p.id] ?? [];
    const pb = boards.filter((b) => b.page === p.id);
    const flows = [];
    const flowFor = (b) => {
      // nearest title row above the board
      let row = null;
      for (const r of rows) if (r.y <= b.y + 1) row = r;
      return row;
    };
    for (const b of pb) {
      const r = flowFor(b);
      const key = r?.id ?? "_";
      let f = flows.find((x) => x.id === key);
      if (!f) flows.push((f = { id: key, title: r?.text ?? p.name, y: r?.y ?? -1e9, boards: [] }));
      f.boards.push(b);
    }
    flows.sort((a, b) => a.y - b.y);
    for (const f of flows) {
      f.boards.sort((a, b) => a.y - b.y || a.x - b.x);
      f.boards = f.boards.map(({ id, title, w, h, fill }) => ({ id, title, w, h, fill }));
      delete f.y;
    }
    return { id: p.id, name: p.name, flows, notes: (stickies[p.id] ?? []).map((s) => s.text) };
  }).filter((p) => p.flows.length),
};

fs.mkdirSync(path.join(root, "src", "wireframes"), { recursive: true });
fs.writeFileSync(path.join(root, "src", "wireframes", "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(`converted ${boards.length} boards across ${manifest.pages.length} pages`);
for (const p of manifest.pages)
  console.log(`- ${p.name}: ${p.flows.map((f) => `${f.title} (${f.boards.length})`).join(", ")}`);
