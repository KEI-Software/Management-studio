"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Resumen", icon: "◧" },
  { href: "/clientes", label: "Clientes", icon: "◉" },
  { href: "/proyectos", label: "Proyectos", icon: "▤" },
  { href: "/pagos", label: "Pagos", icon: "$" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 md:flex-col">
      {links.map((l) => {
        const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
              active ? "bg-brand-dim text-zinc-50 ring-1 ring-inset ring-brand/30" : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
            }`}
          >
            <span className={`w-4 text-center ${active ? "text-brand-light" : "text-zinc-600"}`}>{l.icon}</span>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
