import Image from "next/image";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(226,190,92,0.25)] bg-bg">
      <div className="container-labs flex flex-wrap items-center justify-between gap-6 py-12">
        <div className="flex items-center gap-3">
          <Image
            src="/brand/labs-mark.svg"
            alt=""
            width={28}
            height={33}
            className="h-[33px] w-7"
          />
          <span className="text-lg font-bold tracking-[0.06em] text-ink">
            #LABS{" "}
            <span className="text-[11px] font-medium tracking-[0.42em] text-muted">
              COACHING
            </span>
          </span>
        </div>

        <p className="text-xs font-semibold tracking-[0.34em] text-muted">
          {site.tagline.join(" • ")}
        </p>

        <p className="text-[13px] text-[#8F887A]">
          © 2026 {site.footer.copyrightSuffix}
        </p>
      </div>
    </footer>
  );
}
