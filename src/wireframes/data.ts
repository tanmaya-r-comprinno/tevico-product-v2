import manifest from "./manifest.json";

export type Board = { id: string; title: string; w: number; h: number; fill: boolean };
export type Flow = { id: string; title: string; boards: Board[] };
export type WfPage = { id: string; name: string; flows: Flow[]; notes: string[] };

export const wireframes = manifest as { title: string; pages: WfPage[] };

export type Located = { board: Board; flow: Flow; page: WfPage; index: number };

/** Every board in reading order: page, then flow, then position on the canvas. */
export const allBoards: Located[] = wireframes.pages.flatMap((page) =>
  page.flows.flatMap((flow) => flow.boards.map((board, index) => ({ board, flow, page, index }))),
);

export function locate(id: string) {
  const i = allBoards.findIndex((l) => l.board.id === id);
  if (i < 0) return null;
  return { ...allBoards[i], prev: allBoards[i - 1] ?? null, next: allBoards[i + 1] ?? null };
}
