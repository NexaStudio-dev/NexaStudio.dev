export function LegalPage({
  title,
  intro,
  sections
}: {
  title: string;
  intro: string;
  sections: Array<{ heading: string; content: string }>;
}) {
  return (
    <main className="section-shell">
      <div className="nexo-container max-w-4xl">
        <p className="nexo-kicker">NexaStudio / nexastudio.dev</p>
        <h1 className="mt-5 font-display text-5xl font-semibold md:text-7xl">{title}</h1>
        <p className="nexo-muted mt-6 leading-8">{intro}</p>
        <div className="mt-10 grid gap-5">
          {sections.map((section) => (
            <article key={section.heading} className="glass-panel rounded-[1.2rem] p-6">
              <h2 className="font-display text-2xl font-semibold">{section.heading}</h2>
              <p className="nexo-muted mt-4 leading-8">{section.content}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
