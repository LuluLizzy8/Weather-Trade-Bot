"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage } from "./Chat";
import Message from "./Message";

type Props = { messages: ChatMessage[] };

export default function Conversation({ messages }: Props) {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <main
      className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6"
      aria-live="polite"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        {messages.map((m) => (
          <Message key={m.id} msg={m} />
        ))}
        <div ref={endRef} />
      </div>
    </main>
  );
}
