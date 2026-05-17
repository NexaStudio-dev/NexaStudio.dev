import { LegalPage } from "@/components/legal/legal-page";

export default function CgvPage() {
  return (
    <LegalPage
      title="Conditions générales de vente"
      intro="Ces conditions décrivent les bases commerciales applicables aux prestations NexoStudio proposées sur NEXASTUDIO.DEV."
      sections={[
        {
          heading: "Vendeur",
          content: "Les prestations sont proposées par NexoStudio, studio de développement affilié à la société SauroraaSNC, numéro de société 1031.598.463."
        },
        {
          heading: "Prestations",
          content: "NexoStudio propose des créations numériques sur mesure: plugins Minecraft, serveurs complets, sysadmin, sites web, API, bots Discord et scripts FiveM."
        },
        {
          heading: "Devis",
          content: "Toute prestation personnalisée fait l’objet d’un devis. Le devis précise le périmètre, le prix, les délais, les livrables et les conditions de paiement."
        },
        {
          heading: "Paiement",
          content: "Les modalités de paiement sont définies dans le devis ou sur la page de vente du produit. Un acompte peut être demandé avant le démarrage d’un projet sur mesure."
        },
        {
          heading: "Livraison et modifications",
          content: "La livraison s’effectue selon les modalités prévues au devis. Les modifications hors périmètre initial peuvent faire l’objet d’un devis complémentaire."
        },
        {
          heading: "Produits gratuits et payants",
          content: "Les plugins gratuits peuvent être fournis sans garantie commerciale. Les plugins payants incluent les conditions de support précisées lors de l’achat ou du devis."
        },
        {
          heading: "Droit de rétractation et biens numériques",
          content: "Pour les produits numériques livrés immédiatement ou les prestations personnalisées commencées après accord du client, le droit de rétractation peut être limité conformément aux règles applicables aux contenus numériques et services sur mesure."
        }
      ]}
    />
  );
}
