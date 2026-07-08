import Header from "@/components/Header";
import AgentCard from "@/components/AgentCard";
import { agents } from "@/lib/agents";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <span className="font-mono text-[11px] text-amber tracking-wide">
          NORTHLINE RETAIL CO — AUTOMATION CONSOLE
        </span>
        <h1 className="font-display font-700 text-4xl sm:text-5xl text-ink mt-4 max-w-2xl leading-[1.1]">
          Five departments.
          <br />
          One console of AI agents running them.
        </h1>
        <p className="text-muted mt-5 max-w-xl leading-relaxed">
          Every card below is a live agent, not a mockup. Open a station,
          type a real question, and watch it respond the way it would on
          your own website — grounded in your business, available around
          the clock.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent, i) => (
            <AgentCard key={agent.slug} agent={agent} index={i} />
          ))}
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-muted">
            Built as a live demo — swap the branding, agents, and mock data for any client.
          </span>
        </div>
      </footer>
    </main>
  );
}
