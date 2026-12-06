import Image from "next/image";

/** Isotipo de KEI Software (gema hexagonal azul). */
export function KeiLogo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return <Image src="/brand/kei-logo.png" alt="KEI Software" width={size} height={size} priority className={`object-contain ${className}`} />;
}
