import Link from "next/link";
import { allBoards, wireframes } from "@/wireframes/data";

export const metadata = { title: "Tevico wireframes" };

export default function WireframesIndex() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-bold">Tevico product wireframes</h1>
      <p className="mt-2 text-sm text-zinc-600">
        {wireframes.pages.length} pages, {wireframes.pages.reduce((n, p) => n + p.flows.length, 0)} flows,{" "}
        {allBoards.length} screens and variants. Open any screen, then use Previous / Next or click
        through the links inside it to follow the flow.
      </p>

      {wireframes.pages.map((page) => (
        <section key={page.id} className="mt-10">
          <h2 className="text-lg font-semibold">{page.name}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {page.flows.map((flow) => (
              <div key={flow.id} className="rounded-lg border border-zinc-200 bg-white p-4">
                <h3 className="text-sm font-semibold">{flow.title}</h3>
                <ol className="mt-2 space-y-1 text-sm">
                  {flow.boards.map((b) => (
                    <li key={b.id}>
                      <Link href={`/wireframes/${b.id}`} className="text-zinc-700 underline-offset-2 hover:underline">
                        {b.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          {page.notes.length > 0 && (
            <details className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm">
              <summary className="cursor-pointer font-medium">Design notes ({page.notes.length})</summary>
              <div className="mt-3 space-y-4">
                {page.notes.map((n, i) => (
                  <p key={i} className="whitespace-pre-line text-zinc-700">{n}</p>
                ))}
              </div>
            </details>
          )}
        </section>
      ))}
    </div>
  );
}
