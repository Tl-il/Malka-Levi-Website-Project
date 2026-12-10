import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatQuantityHe(qty: number): string {
  return `${qty.toLocaleString("he-IL")} יח׳`;
}
