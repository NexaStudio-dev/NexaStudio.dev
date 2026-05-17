export function FooterShutdown() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-6 py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.10),transparent_28rem)]" />
      <div className="nexo-container relative flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="nexo-kicker">NexaStudio</p>
          <h2 className="mt-4 font-display text-4xl font-semibold">NexaStudio</h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.18em] text-white/48">Minecraft / Web / API / Discord / FiveM</div>
      </div>
    </footer>
  );
}
