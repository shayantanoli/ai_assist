import Link from "next/link";
import type { Agent } from "@/lib/agents";

export default function AgentCard({ agent, index }: { agent: Agent; index: number }) {
  const accentText = agent.accent === "amber" ? "text-amber" : "text-teal";
  const accentBg = agent.accent === "amber" ? "bg-amber" : "bg-teal";

  return (
    <Link
      href={`/agents/${agent.slug}`}
      className="group relative flex flex-col justify-between rounded-xl border border-border bg-panel p-6 transition-all hover:border-muted hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[11px] text-muted">
            {String(index + 1).padStart(2, "0")} / {agent.code}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-teal">
            <span className={`h-1.5 w-1.5 rounded-full ${accentBg} led-pulse`} />
            ONLINE
          </span>
        </div>
        <h3 className="font-display font-700 text-xl text-ink mb-1">
          {agent.name}
        </h3>
        <p className="text-sm text-muted mb-4">{agent.role}</p>
        <p className="text-sm text-ink/80 leading-relaxed">{agent.summary}</p>
      </div>

      <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
        <div>
          <div className={`font-display font-700 text-2xl ${accentText}`}>
            {agent.metric.value}
          </div>
          <div className="font-mono text-[10px] text-muted uppercase tracking-wide">
            {agent.metric.label}
          </div>
        </div>
        <span className="font-mono text-[11px] text-ink/70 group-hover:text-ink transition-colors">
          Open console →
        </span>
      </div>
    </Link>
  );
}
