import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function InscriptionPage() {
  return (
    <main className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker text-center">Inscription</p>
        <h1 className="mt-5 text-center font-display text-5xl font-semibold">Créer ton espace client</h1>
        <div className="mt-10">
          <AuthForm mode="register" />
        </div>
        <p className="mt-6 text-center text-sm text-white/52">
          Déjà inscrit ? <Link href="/connexion" className="text-cyan-100">Se connecter</Link>
        </p>
      </div>
    </main>
  );
}
