import { cn } from "@/lib/utils";

export function BrandLogo({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-primary via-primary/80 to-blue-700 shadow-lg shadow-primary/30 ring-1 ring-white/10"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-[62%] w-[62%] text-white"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-[13px] font-semibold tracking-wide text-foreground">
          KSP <span className="text-primary">Copilot</span>
        </div>
        <div className="text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
          Karnataka State Police
        </div>
      </div>
    </div>
  );
}
