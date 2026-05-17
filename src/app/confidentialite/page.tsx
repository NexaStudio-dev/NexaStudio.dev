import { LegalPage } from "@/components/legal/legal-page";

export default function ConfidentialitePage() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      intro="Cette page explique comment les informations saisies sur NEXASTUDIO.DEV peuvent être utilisées dans le cadre des demandes de devis, commandes et comptes utilisateurs."
      sections={[
        {
          heading: "Données collectées",
          content: "Les formulaires peuvent collecter un nom, un email ou Discord, un type de projet, un budget, un délai et une description du besoin."
        },
        {
          heading: "Utilisation",
          content: "Les données servent à répondre aux demandes, préparer un devis, traiter une commande, suivre un projet, fournir un support ou améliorer la qualité du service."
        },
        {
          heading: "Stockage local",
          content: "Dans cette version du site, les comptes et devis sont stockés localement dans le navigateur afin de fournir une démonstration fonctionnelle sans backend."
        },
        {
          heading: "Droits utilisateur",
          content: "L’utilisateur peut demander la suppression, correction ou consultation de ses données lorsque le service sera connecté à une infrastructure de production."
        }
      ]}
    />
  );
}
