import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-teal led led-pulse" />
          <span className="font-display font-700 tracking-tight text-lg text-ink">
            OPS ROOM
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-muted border border-border rounded px-1.5 py-0.5">
            DEMO BUILD
          </span>
        </Link>
        <span className="font-mono text-[11px] text-muted">
          5 AGENTS ONLINE
        </span>
      </div>
    </header>
  );
}
