import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function ConnexionPage() {
  return (
    <main className="section-shell">
      <div className="nexo-container">
        <p className="nexo-kicker text-center">Connexion</p>
        <h1 className="mt-5 text-center font-display text-5xl font-semibold">Accéder à ton espace</h1>
        <div className="mt-10">
          <AuthForm mode="login" />
        </div>
        <p className="mt-6 text-center text-sm text-white/52">
          Pas encore de compte ? <Link href="/inscription" className="text-cyan-100">Créer un compte</Link>
        </p>
      </div>
    </main>
  );
}
