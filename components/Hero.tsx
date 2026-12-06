import Image from "next/image";
import { site } from "@/lib/site";
import { Button } from "./ui/Button";
import { Eyebrow } from "./ui/Eyebrow";

export function Hero() {
  const { hero, tagline } = site;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[rgba(226,190,92,0.12)] bg-bg"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 60% at 78% 45%, rgba(212,167,60,0.14), transparent 70%)",
      }}
    >
      <div className="container-labs flex flex-wrap items-center gap-14 py-[clamp(64px,9vw,120px)] pb-[clamp(64px,8vw,110px)]">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
          <Eyebrow>{hero.eyebrow}</Eyebrow>

          <h1 className="font-display text-[clamp(56px,8.4vw,120px)] tracking-[-0.01em] text-ink">
            <span className="block">{hero.titleLine1}</span>
            <span className="text-gold-gradient block">{hero.titleLine2}</span>
          </h1>

          <p className="max-w-[560px] text-lg leading-relaxed text-[#C9C2B4]">
            {hero.body}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <Button
              href={hero.primaryCta.href}
              variant="gold"
              className="min-h-14 px-[34px] text-[14px]"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="ghost"
              className="min-h-14 px-[30px] text-[14px] font-semibold"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>

          <p className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 font-sans text-[13px] font-semibold tracking-[0.34em] text-muted">
            {tagline.map((word, index) => (
              <span key={word} className="inline-flex items-center gap-3.5">
                {index > 0 ? (
                  <span
                    aria-hidden
                    className="inline-block h-[5px] w-[5px] rounded-full bg-gold"
                  />
                ) : null}
                <span>{word}</span>
              </span>
            ))}
          </p>
        </div>

        <div className="flex min-w-0 flex-[1_1_380px] justify-center">
          <Image
            src="/brand/labs-plate.svg"
            alt=""
            width={440}
            height={440}
            priority
            className="plate-animate aspect-square w-[min(440px,86vw)] drop-shadow-[0_40px_90px_rgba(0,0,0,0.7)]"
          />
        </div>
      </div>
    </section>
  );
}
