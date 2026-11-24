import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* Componente no formato do shadcn/ui (cva + cn), mas pintado com os tokens da
   folha do site em vez da paleta do shadcn, senão o site passaria a ter duas
   paletas que não se falam. */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] font-semibold transition-[scale] duration-150 ease-out active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] disabled:opacity-55 disabled:cursor-not-allowed motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--text)] text-[var(--bg)] border border-[var(--text)] hover:bg-[var(--accent)] hover:border-[var(--accent)]",
        outline:
          "bg-transparent text-[var(--text)] border border-[var(--text)] hover:bg-[var(--accent-soft)]",
        ghost:
          "bg-transparent text-[var(--text)] border border-transparent hover:bg-[var(--accent-soft)]",
      },
      size: {
        sm: "h-9 px-3 text-[0.85rem]",
        md: "min-h-11 px-5 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
