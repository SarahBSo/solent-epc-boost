import { cn } from "@/lib/utils";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

// Text logo used until the Solent Check EPC logo file is supplied.
export function Logo({ tone = "light", className }: LogoProps) {
  return (
    <span
      className={cn(
        "flex flex-col leading-none",
        tone === "light" ? "text-primary-foreground" : "text-primary",
        className,
      )}
    >
      <span className="font-heading font-bold text-2xl tracking-tight">Solent EPC</span>
      <span className="text-xs mt-1 opacity-80">a Solent Check service</span>
    </span>
  );
}
