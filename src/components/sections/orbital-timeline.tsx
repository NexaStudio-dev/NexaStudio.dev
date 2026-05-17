const milestones = [
  {
    step: "Brief",
    text: "On clarifie le besoin, les contraintes, les exemples et le résultat attendu."
  },
  {
    step: "Devis",
    text: "Tu reçois une proposition claire avec prix, délai et périmètre."
  },
  {
    step: "Build",
    text: "Développement, configuration, intégration et tests au fur et à mesure."
  },
  {
    step: "Livraison",
    text: "Mise en ligne, fichiers, accès, documentation courte et corrections finales."
  }
];

export function OrbitalTimeline() {
  return (
    <section id="timeline" className="section-shell">
      <div className="nexo-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
          <p className="nexo-kicker">Infrastructure / Du brief au online</p>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold md:text-6xl">
              Un process simple, lisible et maîtrisé.
            </h2>
          </div>
          <p className="nexo-muted max-w-md leading-7">
            Pas d’effet inutile: tu sais où en est ton projet, ce qui est livré et ce qu’il reste à valider.
          </p>
        </div>

        <div className="glass-panel hero-panel-grid relative mt-12 overflow-hidden rounded-[1.4rem] p-5 md:p-7">
          <div className="absolute left-8 right-8 top-[4.6rem] hidden h-px bg-gradient-to-r from-cyan-300/0 via-cyan-300/70 to-cyan-300/0 md:block" />
          <div className="grid gap-4 md:grid-cols-4">
            {milestones.map((item, index) => (
              <article key={item.step} className="nexo-card min-h-56 p-5">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-300/10 font-mono text-sm text-cyan-100">
                    0{index + 1}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/34">
                    {index === milestones.length - 1 ? "Online" : "Step"}
                  </span>
                </div>
                <h3 className="relative z-10 mt-8 font-display text-2xl font-semibold">{item.step}</h3>
                <p className="nexo-muted relative z-10 mt-4 leading-7">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
