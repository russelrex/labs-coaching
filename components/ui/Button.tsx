import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "gold" | "ghost" | "light";
type Slant = "sm" | "md" | "lg" | false;

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  slant?: Slant;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children" | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  gold: "gold-fill hover:brightness-110",
  ghost:
    "border border-[rgba(226,190,92,0.6)] bg-transparent text-ink hover:bg-[rgba(226,190,92,0.08)]",
  light: "bg-ink text-bg hover:brightness-110",
};

const slantClasses = {
  sm: "slant-sm",
  md: "slant",
  lg: "slant-lg",
} as const;

function resolveSlant(variant: Variant, slant: Slant | undefined): Slant {
  if (slant !== undefined) return slant;
  if (variant === "ghost") return false;
  return "md";
}

export function Button({
  variant = "gold",
  slant,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const resolvedSlant = resolveSlant(variant, slant);
  const classes = [
    "inline-flex items-center justify-center gap-2 px-7 font-sans text-[13px] font-bold tracking-[0.18em] uppercase transition-[filter,background-color,color] duration-150",
    "min-h-11 disabled:cursor-not-allowed disabled:opacity-60",
    variantClasses[variant],
    resolvedSlant ? slantClasses[resolvedSlant] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
