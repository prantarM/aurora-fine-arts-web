import React from "react";
import Link from "next/link";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "accent-cyan"
    | "accent-magenta"
    | "accent-yellow";
  isSelected?: boolean;
  href?: string;
  children: React.ReactNode;
}

const EXTERNAL_HREF_RE = /^(?:https?:|mailto:|tel:)/i;

export function Button({
  variant = "primary",
  isSelected = false,
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  let stateClasses = "";

  if (isSelected) {
    switch (variant) {
      case "accent-cyan":
        stateClasses =
          "bg-[var(--color-print-cyan)] text-black shadow-[6px_6px_0px_0px_#000000]";
        break;
      case "accent-magenta":
        stateClasses =
          "bg-[var(--color-print-magenta)] text-white shadow-[6px_6px_0px_0px_#000000]";
        break;
      case "accent-yellow":
        stateClasses =
          "bg-[var(--color-print-yellow)] text-black shadow-[6px_6px_0px_0px_#000000]";
        break;
      case "secondary":
      case "primary":
      default:
        stateClasses = "bg-black text-white shadow-[6px_6px_0px_0px_#00B7EB]";
        break;
    }
  } else {
    switch (variant) {
      case "accent-cyan":
        stateClasses =
          "bg-white text-black hover:bg-[var(--color-print-cyan)] hover:text-black";
        break;
      case "accent-magenta":
        stateClasses =
          "bg-white text-black hover:bg-[var(--color-print-magenta)] hover:text-white";
        break;
      case "accent-yellow":
        stateClasses =
          "bg-white text-black hover:bg-[var(--color-print-yellow)] hover:text-black";
        break;
      case "secondary":
        stateClasses = "bg-white text-black hover:bg-black hover:text-white";
        break;
      case "primary":
      default:
        stateClasses = "bg-white text-black hover:bg-black hover:text-white";
        break;
    }
  }

  const sharedClasses = `inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-none border-2 border-black font-bold uppercase transition-all duration-200 px-6 py-3 md:px-8 md:py-4 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${stateClasses} ${className}`;

  if (href) {
    if (EXTERNAL_HREF_RE.test(href)) {
      return (
        <a href={href} className={sharedClasses}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={sharedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      aria-pressed={isSelected !== undefined ? isSelected : undefined}
      className={sharedClasses}
      {...props}
    >
      {children}
    </button>
  );
}
