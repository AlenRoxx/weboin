import { AuroraBackground } from "@/components/background/AuroraBackground";
import { GridBackground } from "@/components/background/GridBackground";
import { NoiseOverlay } from "@/components/background/NoiseOverlay";

export function SiteBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 bg-background">
      <AuroraBackground />
      <GridBackground />
      <NoiseOverlay />
    </div>
  );
}
