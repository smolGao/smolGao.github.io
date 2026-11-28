import Link from "next/link";

export function Button({ href, children, variant = "secondary" }: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
}) {
  return <Link href={href} className={`button button--${variant}`}>{children}</Link>;
}
