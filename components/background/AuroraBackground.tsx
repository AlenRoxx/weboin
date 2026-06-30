export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -left-1/4 -top-1/3 h-[60vw] w-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-40 blur-[120px] animate-aurora"
        style={{
          background:
            "radial-gradient(circle at center, var(--accent-blue) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -right-1/4 top-1/4 h-[55vw] w-[55vw] max-w-[700px] max-h-[700px] rounded-full opacity-30 blur-[120px] animate-aurora"
        style={{
          background:
            "radial-gradient(circle at center, var(--accent-purple) 0%, transparent 70%)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="absolute bottom-[-20%] left-1/3 h-[50vw] w-[50vw] max-w-[650px] max-h-[650px] rounded-full opacity-25 blur-[120px] animate-aurora"
        style={{
          background:
            "radial-gradient(circle at center, var(--accent-cyan) 0%, transparent 70%)",
          animationDelay: "-12s",
        }}
      />
    </div>
  );
}
