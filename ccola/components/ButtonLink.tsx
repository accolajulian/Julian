import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "red";
}) {
  return (
    <Link href={href} className={`button button--${variant}`}>
      <span>{children}</span>
      <ArrowIcon className="button__icon" />
    </Link>
  );
}
