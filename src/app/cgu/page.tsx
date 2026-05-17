import { LegalPage } from "@/components/legal/legal-page";

export default function CguPage() {
  return (
    <LegalPage
      title="Conditions générales d’utilisation"
      intro="Ces conditions encadrent l’utilisation du site NEXASTUDIO.DEV, du compte utilisateur local et des formulaires disponibles."
      sections={[
        {
          heading: "Accès au site",
          content: "L’accès au site est libre. Certaines fonctionnalités, comme le dashboard, peuvent nécessiter une connexion ou la création d’un compte."
        },
        {
          heading: "Compte utilisateur",
          content: "L’utilisateur s’engage à fournir des informations exactes. En cas de compte client, les accès sont personnels et ne doivent pas être partagés avec un tiers non autorisé."
        },
        {
          heading: "Utilisation autorisée",
          content: "L’utilisateur s’engage à ne pas détourner le site, tenter d’en compromettre la sécurité, copier les contenus ou utiliser les formulaires à des fins abusives."
        },
        {
          heading: "Modification",
          content: "NexaStudio peut modifier ces conditions à tout moment afin de les adapter aux services, obligations légales ou évolutions du site."
        }
      ]}
    />
  );
}
