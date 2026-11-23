"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavItem({ label, round = false }: { label: string; round?: boolean }) {
  const href = `/${label.toLowerCase().replace(/\s+/g, "-")}`;
  const active = usePathname().startsWith(href);
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${active ? "border border-line bg-bg font-medium" : "hover:bg-fill"}`}
    >
      <span className={`size-4 border border-fg/40 ${round ? "rounded-full" : "rounded"}`} />
      {label}
    </Link>
  );
}
