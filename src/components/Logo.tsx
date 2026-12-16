import logoAsset from "@/assets/solent-check-horizontal.png.asset.json";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src={logoAsset.url}
      alt="Solent EPC, a Solent Check service"
      width={407}
      height={210}
      decoding="async"
      className={cn("h-12 w-auto min-[1100px]:h-14", className)}
    />
  );
}
