"use client";

import { FormEvent, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Chibi } from "@/components/character/Chibi";

const suggestions = [
  "What projects has Raymond built?",
  "Tell me about WireLens",
  "How can I contact Raymond?",
];

export function askAssistant(question: string) {
  window.dispatchEvent(new CustomEvent("raymond-ai:ask", { detail: question }));
}

export function AssistantCard({ className = "" }: { className?: string }) {
  const [input, setInput] = useState("");

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    askAssistant(question);
    setInput("");
  };

  return (
    <div className={`glass-strong rounded-2xl p-4 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-mist">
          <Chibi className="h-12 w-12 translate-y-1" />
        </span>
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
            Raymond AI
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="font-mono text-[10px] font-normal text-emerald-600">Online</span>
          </p>
          <p className="font-mono text-[10px] text-ink-soft">local FAQ assistant</p>
        </div>
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-ink">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
        Hi! 👋 Ask me anything about my portfolio!
      </p>

      <ul className="mt-3 flex flex-wrap gap-1.5">
        {suggestions.map((question) => (
          <li key={question}>
            <button
              type="button"
              onClick={() => askAssistant(question)}
              className="rounded-full border border-violet/20 bg-white/70 px-2.5 py-1 text-left font-mono text-[10px] text-ink-soft transition-colors hover:border-violet/60 hover:text-ink"
            >
              {question}
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={send} className="mt-3 flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Type a message..."
          aria-label="Ask Raymond AI"
          className="min-w-0 flex-1 rounded-xl border border-violet/20 bg-white/80 px-3 py-2 text-xs text-ink placeholder:text-ink-soft/70 focus:border-violet"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl bg-violet text-white transition-colors hover:bg-sky"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
