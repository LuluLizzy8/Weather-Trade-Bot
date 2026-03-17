import Chat from "./components/Chat";

const dashboardStats = [
  { label: "Coverage", value: "50 states" },
  { label: "Signals", value: "HDD + CDD" },
  { label: "Response", value: "Instant guidance" },
];

const workflowSteps = [
  {
    id: "01",
    title: "Describe your role",
    copy: "Enter the career or business context you want to hedge or plan around.",
  },
  {
    id: "02",
    title: "Choose your state",
    copy: "Use the state selector so the recommendation matches regional weather exposure.",
  },
  {
    id: "03",
    title: "Review the contract fit",
    copy: "The advisor maps your inputs to Heating or Cooling Degree Day contract guidance.",
  },
];

export default function Home() {
  return (
    <main className="relative h-[100dvh] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.72),transparent_50%)]" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-stretch lg:gap-4 lg:px-6 lg:py-5 xl:gap-5 xl:px-8 xl:py-6">
        <section className="relative shrink-0 overflow-hidden rounded-[32px] border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-[0_24px_80px_rgba(8,28,21,0.12)] backdrop-blur lg:h-full lg:w-[22rem] lg:p-5 xl:w-[24rem] 2xl:w-[26rem]">
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />

          <div className="flex h-full flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[color:var(--accent-strong)] shadow-sm">
                Weather futures console
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[color:var(--muted)]">
                  Career-aware seasonal contract guidance
                </p>
                <h1 className="max-w-xl text-[2rem] font-semibold leading-tight text-[color:var(--accent-strong)] sm:text-[2.35rem] xl:text-[2.7rem]">
                  Plan for weather-driven market swings with a cleaner decision view.
                </h1>
                <p className="max-w-xl text-[13px] leading-5 text-[color:var(--muted)] sm:text-sm">
                  This workspace keeps the same advisor logic, but wraps it in a clearer interface built for quick comparisons, cleaner reading, and smoother mobile use.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {dashboardStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/70 bg-white/80 p-2.5 shadow-[0_12px_32px_rgba(8,28,21,0.08)]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[color:var(--accent-strong)] sm:text-sm">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="rounded-2xl border border-white/70 bg-white/70 px-3 py-2.5 text-xs leading-5 text-[color:var(--muted)] lg:hidden">
                Enter your role and state below to get a weather contract recommendation without leaving the chat view.
              </p>
            </div>

            <div className="hidden gap-2 2xl:grid">
              {workflowSteps.map((step) => (
                <div
                  key={step.id}
                  className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel-strong)] p-3 shadow-[0_10px_24px_rgba(8,28,21,0.06)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--accent-soft)] font-mono text-xs font-semibold text-[color:var(--accent-strong)]">
                      {step.id}
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-sm font-semibold text-[color:var(--accent-strong)]">
                        {step.title}
                      </h2>
                      <p className="text-xs leading-5 text-[color:var(--muted)]">
                        {step.copy}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex min-h-0 min-w-0 flex-1">
          <Chat />
        </section>
      </div>
    </main>
  );
}
