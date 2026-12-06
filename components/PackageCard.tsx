import { icons } from "./icons";
import { Button } from "./ui/Button";
import type { site } from "@/lib/site";

type PackageItem = (typeof site.packages.items)[number];

type PackageCardProps = {
  item: PackageItem;
};

export function PackageCard({ item }: PackageCardProps) {
  return (
    <article
      className={[
        "relative flex h-full flex-col gap-[26px] p-10 transition-colors duration-150",
        "border hover:border-[rgba(226,190,92,0.7)]",
        item.featured
          ? "border-[rgba(226,190,92,0.7)] bg-[linear-gradient(180deg,#1A1710_0%,#0F0F10_100%)]"
          : "border-[rgba(226,190,92,0.35)] bg-[linear-gradient(180deg,#151516_0%,#0F0F10_100%)]",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[22px] text-gold">{item.number}</span>
          <h3 className="font-display text-[40px] leading-none text-ink">
            {item.title}
          </h3>
        </div>
        <span
          className={[
            "px-3 py-1.5 text-[11px] font-bold tracking-[0.2em]",
            item.badge.variant === "solid"
              ? "bg-gold text-bg"
              : "border border-[rgba(226,190,92,0.5)] text-gold",
          ].join(" ")}
        >
          {item.badge.label}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {item.chips.map((chip) => (
          <span
            key={chip}
            className="bg-[rgba(226,190,92,0.1)] px-3.5 py-1.5 text-[13px] text-[#E6E0D3]"
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="slant-lg gold-fill flex items-baseline gap-2.5 px-[26px] py-[18px]">
        <span className="font-display text-[26px]">{item.price.currency}</span>
        <span className="font-display text-[64px] font-black leading-none">
          {item.price.amount}
        </span>
        <span className="text-[13px] font-bold tracking-[0.24em]">
          {item.price.period}
        </span>
      </div>

      <div className="flex flex-col">
        {item.rows.map((row, index) => {
          const Icon = icons[row.icon];
          const isLast = index === item.rows.length - 1;
          return (
            <div
              key={row.label}
              className={[
                "flex items-center justify-between gap-4 py-4",
                "border-t border-white/10",
                isLast ? "border-b border-white/10" : "",
              ].join(" ")}
            >
              <span className="flex items-center gap-3 text-ink-soft">
                <Icon className="h-[22px] w-[22px] shrink-0 text-gold" />
                {row.label}
              </span>
              <span className="whitespace-nowrap font-bold text-ink">
                {row.value}
              </span>
            </div>
          );
        })}
      </div>

      <Button
        href={item.cta.href}
        variant={item.featured ? "gold" : "light"}
        slant={false}
        className="mt-auto min-h-[54px] w-full text-[14px]"
      >
        {item.cta.label}
      </Button>
    </article>
  );
}
