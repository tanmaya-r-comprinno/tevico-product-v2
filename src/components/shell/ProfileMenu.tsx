"use client";

import { useEffect, useRef, useState } from "react";

const item = "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-fill";

export function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const [inviting, setInviting] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close the menu on outside click or Escape.
  useEffect(() => {
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setInviting(false));
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const closeInvite = () => {
    setInviting(false);
    setSent(false);
    setEmail("");
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="grid size-9 place-items-center rounded-full bg-fill text-xs font-medium"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        TM
      </button>

      {open && (
        <div role="menu" className="absolute right-0 mt-2 w-64 rounded-xl border border-line bg-bg p-2 shadow-lg">
          <div className="px-3 py-2">
            <p className="text-sm font-medium">Tanmaya M</p>
            <p className="text-xs text-muted">Admin · Acme Prod</p>
          </div>
          <hr className="my-1 border-line" />
          <button className={item}>Profile & settings</button>
          <button className={item}>
            Switch account <span className="text-xs text-muted">⌘J</span>
          </button>
          <button className={item} onClick={() => (setOpen(false), setInviting(true))}>
            Invite a friend <span className="text-muted">→</span>
          </button>
          <hr className="my-1 border-line" />
          <button className={item}>Log out</button>
        </div>
      )}

      {inviting && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-fg/30 p-4" onClick={closeInvite}>
          <div
            role="dialog"
            aria-labelledby="invite-title"
            className="w-full max-w-md space-y-4 rounded-2xl border border-line bg-bg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 id="invite-title" className="text-lg font-medium">Invite a friend</h2>
                <p className="text-xs text-muted">Know someone who'd like Tevico? They'll get a link to sign up.</p>
              </div>
              <button onClick={closeInvite} className="text-muted" aria-label="Close">✕</button>
            </div>

            {sent ? (
              <div className="space-y-4">
                <div className="rounded-lg bg-fill p-4 text-sm">
                  ✓ Invite sent to <span className="font-medium">{email}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => (setSent(false), setEmail(""))} className="rounded-md bg-fg px-3 py-1.5 text-xs font-medium text-bg">
                    Invite another
                  </button>
                  <button onClick={closeInvite} className="rounded-md border border-line px-3 py-1.5 text-xs">Done</button>
                </div>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label className="block space-y-1">
                  <span className="text-xs font-medium">Email</span>
                  <input
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-fg"
                  />
                </label>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">3 friends invited so far</span>
                  <button type="submit" className="rounded-md bg-fg px-4 py-2 text-xs font-medium text-bg">Send invite</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
