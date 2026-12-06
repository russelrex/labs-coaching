import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { icons } from "./icons";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui/Eyebrow";

export function Contact() {
  const { contact } = site;

  return (
    <section
      id="contact"
      className="border-t border-[rgba(226,190,92,0.12)] bg-surface"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 70% at 15% 50%, rgba(212,167,60,0.12), transparent 70%)",
      }}
    >
      <div className="container-labs section-pad flex flex-wrap items-stretch gap-14">
        <Reveal className="flex min-w-0 flex-[1_1_380px] flex-col gap-7">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2 className="font-display text-[clamp(40px,5.5vw,72px)] text-ink">
            <span className="block">{contact.titleLine1}</span>
            <span className="block">{contact.titleLine2}</span>
          </h2>

          <div className="mt-auto flex flex-col gap-1">
            {contact.channels.map((channel) => {
              const Icon = icons[channel.icon];
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="flex min-h-14 items-center gap-4 border-b border-white/[0.08] text-ink transition-colors hover:text-gold"
                  {...(channel.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon className="h-6 w-6 shrink-0 text-gold" />
                  <span className="flex flex-col leading-snug">
                    <span className="text-[11px] tracking-[0.24em] text-muted-2">
                      {channel.label}
                    </span>
                    <span className="text-[17px]">{channel.value}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>

        <Reveal fill className="min-w-0 flex-[1_1_440px]">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
