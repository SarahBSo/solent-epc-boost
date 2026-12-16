import { cn } from "@/lib/utils";
import mark from "@/assets/solent-check-epc-mark.png.asset.json";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

// Square Solent Check mark with the name beside it, until the horizontal logo file is supplied.
export function Logo({ tone = "light", className }: LogoProps) {
  return (
    <span
      className={cn(
        "flex items-center gap-3",
        tone === "light" ? "text-primary-foreground" : "text-primary",
        className,
      )}
    >
      <img src={mark.url} alt="" width="44" height="44" className="h-10 w-10 md:h-11 md:w-11 rounded-md" />
      <span className="flex flex-col leading-none">
        <span className="font-heading font-bold text-2xl tracking-tight">Solent EPC</span>
        <span className="text-xs mt-1 opacity-80">a Solent Check service</span>
      </span>
    </span>
  );
}
