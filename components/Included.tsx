import { site } from "@/lib/site";
import { ArrowRightIcon, icons } from "./icons";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui/Eyebrow";

export function Included() {
  const { included } = site;

  return (
    <section
      id="included"
      className="border-y border-[rgba(226,190,92,0.12)] bg-surface"
    >
      <div className="container-labs section-pad flex flex-col gap-14">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-3.5">
              <Eyebrow>{included.eyebrow}</Eyebrow>
              <h2 className="font-display text-[clamp(40px,5.5vw,72px)] text-ink">
                {included.title}
              </h2>
            </div>
            <p className="max-w-[420px] text-muted">{included.body}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] items-stretch gap-5">
          {included.features.map((feature) => {
            const Icon = icons[feature.icon];
            return (
              <Reveal key={feature.title} fill>
                <div className="flex h-full flex-col gap-[18px] border border-white/[0.08] bg-card p-[30px] transition-colors duration-150 hover:border-[rgba(226,190,92,0.7)]">
                  <Icon className="h-9 w-9 shrink-0 text-gold" />
                  <h3 className="text-lg font-bold text-ink">{feature.title}</h3>
                  {feature.text ? (
                    <p className="mt-auto text-sm text-[#ABA495]">{feature.text}</p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}

          <Reveal fill>
            <a
              href={included.cta.href}
              className="group gold-fill flex h-full min-h-[180px] flex-col justify-between gap-[18px] p-[30px] transition-[filter] duration-150 hover:brightness-110"
            >
              <span className="font-display text-[34px] font-black leading-none">
                {included.cta.title}
              </span>
              <span className="flex items-center gap-2.5 text-[13px] font-bold tracking-[0.18em]">
                {included.cta.label}
                <ArrowRightIcon className="group-hover-nudge h-5 w-5 transition-transform duration-150" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
