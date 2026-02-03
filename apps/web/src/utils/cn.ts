/**
 * Simple class name merger (Tailwind-friendly).
 * For full clsx/classnames merge use a library.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
