import { Fragment } from "react";
import { portfolioData } from "../data.js";

export function MarqueeRibbon() {
  const items = portfolioData.marqueeItems;

  return (
    <div
      aria-label="Engineering focus areas"
      className="marquee-container relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/70 dark:bg-[#0d0d10] py-3.5 select-none"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? "true" : undefined}
            className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-400"
          >
            {items.map((item) => (
              <Fragment key={`${dup}-${item}`}>
                <span className="whitespace-nowrap transition-colors duration-150 hover:text-red-600 dark:hover:text-red-400">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="text-red-600 dark:text-red-500"
                >
                  ·
                </span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
