import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Helper padrão do shadcn/ui: junta classes e resolve conflito de utility. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
