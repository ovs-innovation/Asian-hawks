import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius)] text-sm font-semibold transition disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]",
        secondary: "bg-white text-[var(--primary)] border border-[var(--primary)] hover:bg-[#eff6ff]",
        ghost: "text-[var(--text-secondary)] hover:bg-[var(--section)] hover:text-[var(--heading)]",
        outline: "border border-[var(--border)] bg-white hover:bg-[var(--section)]",
        destructive: "bg-[var(--cta)] text-white hover:bg-[var(--cta-hover)]",
        link: "text-[var(--primary)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-6 text-[15px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export function Button({
  className,
  variant,
  size,
  asChild,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp suppressHydrationWarning className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
