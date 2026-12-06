import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const borderOpacity = ["#E2BE5C", "rgba(226,190,92,0.5)", "rgba(226,190,92,0.25)"];

export function HowItWorks() {
  const { howItWorks } = site;

  return (
    <section id="how" className="section-pad">
      <div className="container-labs flex flex-col gap-14">
        <Reveal>
          <SectionHeading
            eyebrow={howItWorks.eyebrow}
            title={howItWorks.title}
          />
        </Reveal>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-stretch gap-7">
          {howItWorks.steps.map((step, index) => (
            <Reveal key={step.number} fill>
              <div
                className="flex h-full flex-col gap-3.5 border-t-2 pt-6"
                style={{ borderColor: borderOpacity[index] }}
              >
                <span className="font-display text-gold-gradient text-[64px] font-black leading-none">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-auto text-muted">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
