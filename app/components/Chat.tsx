'use client';

import React, { useState } from 'react';
import Conversation from './Conversation';
import { Header } from './Header';
import InputBox from './InputBox';

export type ChatMessage = {
  id: string;
  role: 'user' | 'bot';
  text: string;
};

const LOADING_MESSAGE = 'typing...';

function parseJsonish(input: string): Record<string, any> | null {
  let s = input?.trim();
  if (!s || !s.startsWith('{') || !s.endsWith('}')) return null;

  s = s.replace(/([{,]\s*)([A-Za-z_\/]+)\s*:/g, '$1"$2":');
  s = s.replace(/'/g, '"');
  s = s.replace(/:\s*([A-Za-z]+)\s*(?=[,}])/g, ': "$1"');

  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

type Rec = {
  start_month?: string;
  end_month?: string;
  ['HDD/CDD']?: string;
  type?: string;
  explanation?: string;
};

function extractFallbackText(payload: unknown): string | null {
  if (typeof payload === 'string') {
    const parsed = parseJsonish(payload);
    if (parsed) {
      return extractFallbackText(parsed);
    }

    return payload.trim() || null;
  }

  if (!payload || typeof payload !== 'object') {
    return null;
  }

  const record = payload as Record<string, unknown>;
  const directCandidates = [
    record.error,
    record.message,
    record.Message,
    record.details,
    record.detail,
  ];

  for (const candidate of directCandidates) {
    if (typeof candidate === 'string' && candidate.trim()) {
      return candidate.trim();
    }
  }

  if (typeof record.res === 'string' && record.res.trim()) {
    return record.res.trim();
  }

  if (typeof record.body === 'string' && record.body.trim()) {
    return record.body.trim();
  }

  if ('upstream' in record) {
    return extractFallbackText(record.upstream);
  }

  return null;
}

function buildRecommendation(rec: Rec): string | null {
  const type = rec['HDD/CDD'] ?? rec.type;
  const start = rec.start_month;
  const end = rec.end_month;

  if (!type || !start || !end) return null;

  return `Based on your career and location, I recommend focusing on **${String(
    type
  ).toUpperCase()}** contracts from **${start}** through **${end}**.`;
}

function formatFinalOutput(args: {
  recSentence: string | null;
  recommendationFallback?: string | null;
}): string {
  const { recSentence, recommendationFallback } = args;

  const recommendationLine =
    recSentence ??
    (recommendationFallback && recommendationFallback.trim()
      ? recommendationFallback.trim()
      : 'The weather service responded, but it did not include a recommendation.');

  return `${recommendationLine}`;
}

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      text:
        "Welcome to Weather Trade Advisor. I can help you identify which weather futures, Heating Degree Days (HDD) or Cooling Degree Days (CDD), may be most relevant for your career and location.\n\nStart by entering your **career** and choosing your **state** below.",
    },
  ]);

  const handleSend = async ({
    text,
    optionValue,
    optionLabel,
  }: {
    text: string;
    optionValue: string;
    optionLabel: string;
  }) => {
    const clean = text.trim();
    if (!clean || !optionValue) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text: `**Career:** ${clean}\n**Location:** ${optionLabel}`,
    };

    const loadingId = crypto.randomUUID();

    setMessages((current) => [
      ...current,
      userMsg,
      { id: loadingId, role: 'bot', text: LOADING_MESSAGE },
    ]);

    try {
      const res = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ career: clean, state: optionValue }),
      });

      const isJson =
        res.headers.get('content-type')?.includes('application/json') ?? false;

      if (!res.ok) {
        const errorPayload = isJson ? await res.json() : await res.text();
        const errorMessage =
          extractFallbackText(errorPayload) ??
          `Request failed with HTTP ${res.status}.`;

        throw new Error(errorMessage);
      }

      let replyText: string;

      if (isJson) {
        const data: any = await res.json();

        let rec: Rec | null = null;
        let plain = extractFallbackText(data);

        if (data && typeof data === 'object') {
          if (
            data.start_month ||
            data.end_month ||
            data['HDD/CDD'] ||
            data.type ||
            data.explanation
          ) {
            rec = data as Rec;
          } else if (data.res && typeof data.res === 'object') {
            rec = data.res as Rec;
          } else if (typeof data.res === 'string') {
            rec = parseJsonish(data.res) as Rec | null;
            if (!rec && !plain) plain = data.res;
          }
        } else if (typeof data === 'string') {
          rec = parseJsonish(data) as Rec | null;
          if (!rec && !plain) plain = data;
        }

        const sentence = rec ? buildRecommendation(rec) : null;

        replyText = formatFinalOutput({
          recSentence: sentence,
          recommendationFallback: rec ? null : plain ?? null,
        });
      } else {
        const raw = await res.text();
        const rec = parseJsonish(raw) as Rec | null;
        const sentence = buildRecommendation(rec ?? {});
        const fallback = rec ? null : extractFallbackText(raw);

        replyText = formatFinalOutput({
          recSentence: sentence,
          recommendationFallback: fallback,
        });
      }

      setMessages((current) =>
        current.map((msg) =>
          msg.id === loadingId ? { ...msg, text: replyText } : msg
        )
      );
    } catch (err) {
      console.error(err);
      const errorMessage =
        err instanceof Error && err.message.trim()
          ? err.message
          : "Sorry, I couldn't reach the service. Please try again.";

      setMessages((current) =>
        current.map((msg) =>
          msg.id === loadingId
            ? { ...msg, text: errorMessage }
            : msg
        )
      );
    }
  };

  return (
    <section className="flex h-full min-h-0 min-w-0 w-full flex-1 flex-col overflow-hidden rounded-[32px] border border-white/70 bg-[color:var(--panel-strong)] shadow-[0_24px_80px_rgba(8,28,21,0.14)] backdrop-blur">
      <Header messageCount={messages.length} />
      <Conversation messages={messages} />
      <InputBox onSend={handleSend} />
    </section>
  );
}
