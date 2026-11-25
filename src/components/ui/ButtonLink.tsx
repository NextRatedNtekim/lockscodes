import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = { href: string; children: React.ReactNode; variant?: "lime" | "ghost" | "light"; external?: boolean; className?: string };

const styles = {
  lime: "bg-lime text-black hover:bg-white",
  light: "bg-paper text-black hover:bg-lime",
  ghost: "border border-white/20 text-paper hover:border-lime hover:text-lime",
};

export function ButtonLink({ href, children, variant = "lime", external, className }: Props) {
  const cls = cn("group inline-flex items-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold transition-colors duration-300", styles[variant], className);
  const inner = (<>{children}<ArrowUpRight size={17} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></>);
  return external
    ? <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
    : <Link href={href} className={cls}>{inner}</Link>;
}
