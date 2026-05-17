import { LegalPage } from "@/components/legal/legal-page";

export default function MentionsLegalesPage() {
  return (
    <LegalPage
      title="Mentions légales"
      intro="Informations légales relatives au site NEXASTUDIO.DEV et aux services proposés par NexaStudio."
      sections={[
        {
          heading: "Éditeur du site",
          content: "Le site NEXASTUDIO.DEV est édité par NexaStudio, studio de développement affilié à la société SauroraaSNC, numéro de société 1031.598.463."
        },
        {
          heading: "Contact",
          content: "Pour toute demande, réclamation ou question liée au site, l’utilisateur peut contacter NexaStudio via le formulaire de devis disponible sur NEXASTUDIO.DEV."
        },
        {
          heading: "Propriété intellectuelle",
          content: "Les textes, interfaces, éléments graphiques, logos, codes et contenus présentés sur ce site sont protégés. Toute reproduction non autorisée est interdite."
        },
        {
          heading: "Responsabilité",
          content: "NexaStudio s’efforce de maintenir les informations à jour, mais ne peut garantir l’absence totale d’erreur, d’interruption temporaire du service ou d’incompatibilité liée à un environnement tiers."
        }
      ]}
    />
  );
}
