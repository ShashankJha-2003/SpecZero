import { ShieldCheck } from 'lucide-react';

export function AnnouncementBar({
  message = 'Quality-Checked Refurbished Technology at Better Prices.',
}) {
  return (
    <div
      role="region"
      aria-label="Store announcement"
      className="relative z-40 border-b border-brand-violet-border/50 bg-[#050812]/90 text-slate-200 backdrop-blur-md"
    >
      <div className="container-ironspec flex items-center justify-center gap-2.5 py-2 text-center text-xs font-medium tracking-wide sm:text-[13px]">
        <span className="inline-flex h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#27d7ff]" aria-hidden="true" />
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-cobalt" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </div>
  );
}
