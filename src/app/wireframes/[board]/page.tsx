import Link from "next/link";
import { notFound } from "next/navigation";
import { allBoards, locate } from "@/wireframes/data";

export function generateStaticParams() {
  return allBoards.map((l) => ({ board: l.board.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ board: string }> }) {
  const { board } = await params;
  const l = locate(board);
  return { title: l ? `${l.board.title} · ${l.page.name} · Tevico wireframes` : "Not found" };
}

export default async function BoardPage({ params }: { params: Promise<{ board: string }> }) {
  const { board } = await params;
  const l = locate(board);
  if (!l) notFound();
  const { flow, page, prev, next, index } = l;

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="min-w-0 flex-1">
          <div className="truncate text-xs text-zinc-500">
            <Link href="/wireframes" className="hover:underline">Wireframes</Link> / {page.name} / {flow.title}
          </div>
          <h1 className="truncate text-base font-semibold">{l.board.title}</h1>
        </div>
        <span className="text-xs text-zinc-500">
          {index + 1} of {flow.boards.length} in this flow
        </span>
        <div className="flex gap-2">
          {prev ? (
            <Link href={`/wireframes/${prev.board.id}`} className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-100" title={prev.board.title}>
              ← Previous
            </Link>
          ) : null}
          {next ? (
            <Link href={`/wireframes/${next.board.id}`} className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm text-white hover:bg-zinc-700" title={next.board.title}>
              Next →
            </Link>
          ) : null}
          <a href={`/wireframes/${l.board.id}.html`} target="_blank" rel="noreferrer" className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-100">
            Full screen
          </a>
        </div>
      </header>
      <div className="flex-1 overflow-x-auto p-4">
        <iframe
          key={l.board.id}
          src={`/wireframes/${l.board.id}.html`}
          title={l.board.title}
          className="mx-auto block rounded-md border border-zinc-200 bg-white shadow-sm"
          style={{
            width: l.board.fill ? "100%" : l.board.w,
            minWidth: l.board.fill ? 1024 : undefined,
            maxWidth: l.board.fill ? l.board.w : undefined,
            height: l.board.h,
          }}
        />
      </div>
    </div>
  );
}
