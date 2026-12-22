"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { wireframes } from "./data";

export default function Sidebar() {
  const pathname = usePathname();
  const active = pathname.split("/")[2] ?? "";
  const activePage = wireframes.pages.find((p) =>
    p.flows.some((f) => f.boards.some((b) => b.id === active)),
  )?.id;
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  return (
    <nav aria-label="Wireframe screens" className="flex h-full flex-col">
      <div className="border-b border-zinc-200 p-4">
        <Link href="/wireframes" className="block text-sm font-bold text-zinc-900">
          Tevico wireframes
        </Link>
        <label htmlFor="wf-search" className="sr-only">Search screens</label>
        <input
          id="wf-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search screens…"
          className="mt-3 h-9 w-full rounded-md border border-zinc-300 bg-white px-3 text-sm"
        />
      </div>
      <div className="flex-1 overflow-y-auto p-2 text-sm">
        {wireframes.pages.map((page) => {
          const isOpen = q !== "" || (open[page.id] ?? page.id === activePage);
          const flows = page.flows
            .map((f) => ({
              ...f,
              boards: f.boards.filter(
                (b) => !q || b.title.toLowerCase().includes(q) || f.title.toLowerCase().includes(q),
              ),
            }))
            .filter((f) => f.boards.length);
          if (!flows.length) return null;
          const count = page.flows.reduce((n, f) => n + f.boards.length, 0);
          return (
            <div key={page.id} className="mb-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen((o) => ({ ...o, [page.id]: !isOpen }))}
                className="flex w-full items-center justify-between rounded-md px-2 py-2 text-left font-semibold text-zinc-800 hover:bg-zinc-100"
              >
                <span>{page.name}</span>
                <span className="text-xs font-normal text-zinc-500">{count}</span>
              </button>
              {isOpen &&
                flows.map((flow) => (
                  <div key={flow.id} className="mb-2 ml-2 border-l border-zinc-200 pl-2">
                    <div className="px-2 pt-2 pb-1 text-xs font-medium uppercase tracking-wide text-zinc-500">
                      {flow.title}
                    </div>
                    {flow.boards.map((b) => (
                      <Link
                        key={b.id}
                        href={`/wireframes/${b.id}`}
                        aria-current={b.id === active ? "page" : undefined}
                        className={`block rounded-md px-2 py-1.5 leading-snug ${
                          b.id === active
                            ? "bg-zinc-900 text-white"
                            : "text-zinc-700 hover:bg-zinc-100"
                        }`}
                      >
                        {b.title}
                      </Link>
                    ))}
                  </div>
                ))}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
