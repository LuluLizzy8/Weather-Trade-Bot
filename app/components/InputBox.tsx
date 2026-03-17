"use client";

import { useState } from "react";
import { USStates } from "../data";

type InputBoxProps = {
  onSend: (payload: { text: string; optionValue: string; optionLabel: string }) => void;
  options?: { label: string; value: string }[];
  optionPlaceholder?: string;
};

export default function InputBox({
  onSend,
  options = USStates,
  optionPlaceholder = "Select your state",
}: InputBoxProps) {
  const [text, setText] = useState("");
  const [choice, setChoice] = useState("");

  const isValid = text.trim().length > 0 && choice.length > 0;

  const submit = () => {
    if (!isValid) return;

    const selected = options.find((option) => option.value === choice);
    if (!selected) return;

    onSend({
      text: text.trim(),
      optionValue: choice,
      optionLabel: selected.label,
    });

    setText("");
    setChoice("");
  };

  const onTextKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const onSelectKeyDown = (e: React.KeyboardEvent<HTMLSelectElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="border-t border-[color:var(--line)] bg-white/85 px-4 py-4 backdrop-blur sm:px-6">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.25fr)_minmax(14rem,0.75fr)_auto]">
          <label className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
              Career
            </span>
            <input
              className="h-12 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel-strong)] px-4 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-emerald-100"
              placeholder="For example: utility planner, HVAC contractor, commodity analyst"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={onTextKeyDown}
              aria-label="Career"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
              State
            </span>
            <select
              className="h-12 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel-strong)] px-4 text-sm text-[color:var(--foreground)] outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-emerald-100"
              value={choice}
              onChange={(e) => setChoice(e.target.value)}
              onKeyDown={onSelectKeyDown}
              aria-label="State"
            >
              <option value="">{optionPlaceholder}</option>
              {options.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col gap-2 lg:justify-end">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--muted)]">
              Submit
            </span>
            <button
              onClick={submit}
              className="h-12 rounded-2xl bg-[linear-gradient(135deg,#1b6a57,#124739)] px-5 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(18,71,57,0.24)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
              disabled={!isValid}
              aria-label="Send message"
            >
              Get recommendation
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm text-[color:var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>Enter sends your request after both fields are filled in.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--muted)]">
            Review important decisions independently.
          </p>
        </div>
      </div>
    </div>
  );
}
