"use client";

import { useRef, useState } from "react";
import type { Agent } from "@/lib/agents";

type Msg = { role: "user" | "assistant"; content: string };

export default function ChatWidget({ agent }: { agent: Agent }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content: `${agent.code} online. Ask me anything about ${agent.role.toLowerCase()} — I'm using sample data for Northline Retail Co so answers feel real.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const accentBg = agent.accent === "amber" ? "bg-amber" : "bg-teal";
  const accentText = agent.accent === "amber" ? "text-amber" : "text-teal";

  async function send(text: string) {
    if (!text.trim() || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          department: agent.slug,
          messages: next,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Request failed (${res.status})`);
      }

      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch (e: any) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: `⚠ Error: ${e.message || "Couldn't reach the agent backend."}`,
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
      }, 50);
    }
  }

  return (
    <div className="flex flex-col rounded-xl border border-border bg-panel overflow-hidden h-[560px]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-panel2">
        <span className="font-mono text-[11px] text-muted">
          {agent.code} // LIVE SESSION
        </span>
        <span className={`flex items-center gap-1.5 font-mono text-[10px] ${accentText}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${accentBg} led-pulse`} />
          {loading ? "THINKING" : "READY"}
        </span>
      </div>

      <div ref={scrollRef} className="chat-scroll flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
              m.role === "user"
                ? "ml-auto bg-ink text-bg"
                : "bg-panel2 border border-border text-ink/90"
            }`}
          >
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="bg-panel2 border border-border text-muted rounded-lg px-3.5 py-2.5 text-sm w-fit font-mono">
            ...
          </div>
        )}
      </div>

      <div className="border-t border-border p-3 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {agent.suggestedPrompts.map((p) => (
            <button
              key={p}
              onClick={() => send(p)}
              disabled={loading}
              className="font-mono text-[10px] text-muted border border-border rounded px-2 py-1 hover:text-ink hover:border-muted transition-colors disabled:opacity-50"
            >
              {p}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message…"
            className="flex-1 bg-bg border border-border rounded-lg px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-muted outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg px-4 py-2 text-sm font-medium bg-ink text-bg disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}