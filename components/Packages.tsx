import { site } from "@/lib/site";
import { PackageCard } from "./PackageCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Packages() {
  const { packages } = site;

  return (
    <section id="packages" className="section-pad">
      <div className="container-labs">
        <Reveal>
          <SectionHeading
            eyebrow={packages.eyebrow}
            title={packages.title}
            subtitle={packages.subtitle}
            className="mb-14"
          />
        </Reveal>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-stretch gap-7">
          {packages.items.map((item) => (
            <Reveal key={item.id} fill>
              <PackageCard item={item} />
            </Reveal>
          ))}
        </div>

        <p className="mt-7 text-center text-[13px] italic text-muted-2">
          {packages.footnote}
        </p>
      </div>
    </section>
  );
}
