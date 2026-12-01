import { Gift, Sparkles, TreePine } from "lucide-react";

export function ChristmasTrim() {
  return (
    <div className="christmas-trim border-b border-gold/30 bg-festive-green text-festive-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-2 text-xs font-semibold sm:text-sm">
        <TreePine aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
        <span>Merry Christmas from ShopArena NG</span>
        <Gift aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
        <Sparkles aria-hidden="true" className="hidden h-4 w-4 text-gold sm:block" />
      </div>
      <div aria-hidden="true" className="christmas-garland h-5 overflow-hidden">
        <svg viewBox="0 0 1200 24" width="1200" height="24" className="mx-auto h-6 w-full min-w-[600px] text-gold" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="christmas-lights" width="120" height="24" patternUnits="userSpaceOnUse">
              <path d="M0 2 Q30 18 60 2 Q90 18 120 2" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.55" />
              <path d="M30 10v4 M90 10v4" stroke="currentColor" />
              <path d="M26 17a4 4 0 0 1 8 0v2a4 4 0 0 1-8 0z" className="fill-festive-red" />
              <path d="M86 17a4 4 0 0 1 8 0v2a4 4 0 0 1-8 0z" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="1200" height="24" fill="url(#christmas-lights)" />
        </svg>
      </div>
    </div>
  );
}