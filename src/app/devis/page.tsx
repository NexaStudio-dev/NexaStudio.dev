import { QuoteForm } from "@/components/forms/quote-form";

export default function DevisPage() {
  return (
    <main className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker">Devis</p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold md:text-7xl">Explique ton projet, on te répond proprement.</h1>
        <p className="nexo-muted mt-5 max-w-2xl leading-8">
          Plus tu donnes de détails, plus le devis sera précis: fonctionnalités, plateformes, budget, délai, exemples et priorités.
        </p>
        <div className="mt-10">
          <QuoteForm />
        </div>
      </div>
    </main>
  );
}
