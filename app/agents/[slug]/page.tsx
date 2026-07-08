import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";
import { agents, getAgent } from "@/lib/agents";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export default function AgentPage({ params }: { params: { slug: string } }) {
  const agent = getAgent(params.slug);
  if (!agent) return notFound();

  const accentText = agent.accent === "amber" ? "text-amber" : "text-teal";

  return (
    <main className="min-h-screen">
      <Header />
      <section className="max-w-6xl mx-auto px-6 py-10">
        <Link href="/" className="font-mono text-[11px] text-muted hover:text-ink">
          ← back to console
        </Link>

        <div className="grid lg:grid-cols-[320px_1fr] gap-8 mt-6">
          <aside>
            <span className={`font-mono text-[11px] ${accentText}`}>{agent.code}</span>
            <h1 className="font-display font-700 text-3xl text-ink mt-2 leading-tight">
              {agent.name}
            </h1>
            <p className="text-muted mt-1 text-sm">{agent.role}</p>
            <p className="text-ink/80 text-sm leading-relaxed mt-4">
              {agent.summary}
            </p>

            <div className="mt-6 rounded-lg border border-border bg-panel p-4">
              <div className={`font-display font-700 text-2xl ${accentText}`}>
                {agent.metric.value}
              </div>
              <div className="font-mono text-[10px] text-muted uppercase tracking-wide">
                {agent.metric.label}
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <span className="font-mono text-[10px] text-muted uppercase tracking-wide">
                Other stations
              </span>
              <div className="flex flex-col gap-1.5">
                {agents
                  .filter((a) => a.slug !== agent.slug)
                  .map((a) => (
                    <Link
                      key={a.slug}
                      href={`/agents/${a.slug}`}
                      className="font-mono text-[11px] text-muted hover:text-ink border border-border rounded px-2.5 py-1.5"
                    >
                      {a.code} — {a.name}
                    </Link>
                  ))}
              </div>
            </div>
          </aside>

          <ChatWidget agent={agent} />
        </div>
      </section>
    </main>
  );
}
