type HeaderProps = {
  messageCount: number;
};

export const Header = ({ messageCount }: HeaderProps) => {
  return (
    <header className="relative overflow-hidden border-b border-[color:var(--line)] bg-[linear-gradient(135deg,rgba(12,58,47,0.98),rgba(34,103,84,0.96))] px-5 py-4 text-white sm:px-6">
      <div className="absolute inset-y-0 right-0 w-48 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),transparent_70%)]" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/65">
            Weather Trade Advisor
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">
            Seasonal contract guidance
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-white/72">
            Match a career profile and state to the weather futures exposure that may matter most.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur sm:self-auto">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.8)]" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/60">
              Session
            </p>
            <p className="text-sm font-medium text-white">
              {messageCount} messages
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
