import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatMessage } from "./Chat";

export default function Message({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === "user";
  const isTyping = !isUser && msg.text === "typing...";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[88%] rounded-[26px] border px-4 py-4 text-sm shadow-[0_14px_30px_rgba(8,28,21,0.08)] sm:max-w-[80%] ${
          isUser
            ? "border-emerald-200 bg-[linear-gradient(180deg,#f2fbf6,#dff2e9)] text-[color:var(--accent-strong)]"
            : "border-[color:var(--line)] bg-white text-[color:var(--foreground)]"
        }`}
      >
        <div className="mb-3 flex items-center gap-3">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-2xl text-xs font-semibold uppercase tracking-[0.12em] ${
              isUser
                ? "bg-[color:var(--accent)] text-white"
                : "bg-[color:var(--accent-soft)] text-[color:var(--accent-strong)]"
            }`}
          >
            {isUser ? "You" : "AI"}
          </div>
          <div>
            <p className="font-medium text-[color:var(--accent-strong)]">
              {isUser ? "Your scenario" : "Advisor response"}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
              {isUser ? "Input" : isTyping ? "Analyzing" : "Recommendation"}
            </p>
          </div>
        </div>

        {isTyping ? (
          <div className="flex items-center gap-2 px-1 py-2">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[color:var(--accent)]" />
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[color:var(--accent)] [animation-delay:120ms]" />
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[color:var(--accent)] [animation-delay:240ms]" />
          </div>
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ children }) => (
                <p className="mb-3 leading-7 last:mb-0">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-outside space-y-1 pl-6">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-outside space-y-1 pl-6">{children}</ol>
              ),
              li: ({ children }) => <li className="leading-relaxed">{children}</li>,
              strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
            }}
          >
            {msg.text}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
}
