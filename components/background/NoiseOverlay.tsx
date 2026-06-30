export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] bg-noise opacity-[0.025] mix-blend-overlay"
    />
  );
}
