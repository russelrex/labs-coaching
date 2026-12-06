"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";
import { Button } from "./ui/Button";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(226,190,92,0.18)] bg-[#0A0A0B]/90 backdrop-blur">
      <div className="container-labs flex h-20 items-center justify-between gap-6">
        <a
          href="#top"
          className="flex items-center gap-3"
          aria-label="#LABS Coaching home"
          onClick={closeMenu}
        >
          <Image
            src="/brand/labs-mark.svg"
            alt=""
            width={34}
            height={40}
            className="h-10 w-[34px]"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-sans text-[22px] font-bold tracking-[0.06em] text-ink">
              #LABS
            </span>
            <span className="mt-1 font-sans text-[10px] font-semibold tracking-[0.42em] text-muted">
              COACHING
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-sans text-[13px] font-semibold tracking-[0.14em] text-ink-soft transition-colors duration-150 hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="#contact" variant="gold" slant="sm" className="min-h-11 px-[22px] tracking-[0.16em]">
            START NOW
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-ink md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      <div
        id={menuId}
        hidden={!open}
        className="border-t border-[rgba(226,190,92,0.18)] bg-bg md:hidden"
      >
        <nav className="container-labs flex flex-col gap-1 py-4" aria-label="Mobile">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center font-sans text-[15px] font-semibold tracking-[0.14em] text-ink-soft transition-colors hover:text-gold"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <Button
              href="#contact"
              variant="gold"
              className="w-full min-h-12"
              onClick={closeMenu}
            >
              START NOW
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
