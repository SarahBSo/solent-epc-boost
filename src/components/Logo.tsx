import { cn } from "@/lib/utils";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

// Text wordmark only, until the horizontal logo file (SCEPC_Horizontal.png) replaces it.
export function Logo({ tone = "light", className }: LogoProps) {
  return (
    <span
      className={cn(
        "flex flex-col gap-0.5",
        tone === "light" ? "text-primary-foreground" : "text-primary",
        className,
      )}
    >
      <span className="flex items-center gap-2 font-heading font-bold text-[22px] leading-none tracking-tight whitespace-nowrap">
        <span aria-hidden="true" className="block w-2.5 h-2.5 bg-secondary flex-shrink-0" />
        Solent EPC
      </span>
      <span className="text-xs leading-4 opacity-70 whitespace-nowrap">a Solent Check service</span>
    </span>
  );
}
