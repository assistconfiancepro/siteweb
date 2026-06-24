import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Politique de Confidentialité | ASSIST & CONFIANCE",
  description: "Politique de confidentialité et protection des données personnelles - ASSIST & CONFIANCE",
}

export default function Confidentialite() {
  return (
    <main className="min-h-screen bg-background py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à l&apos;accueil
        </Link>

        <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-8">
          Politique de Confidentialité
        </h1>

        <div className="prose prose-neutral max-w-none space-y-8">
          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Introduction
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              La protection de vos données personnelles est une priorité pour ASSIST &amp; CONFIANCE. 
              Cette politique de confidentialité vous informe sur la façon dont nous collectons, 
              utilisons et protégeons vos informations lorsque vous utilisez notre site web.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Données collectées
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Nous collectons les données que vous nous fournissez volontairement via notre 
              formulaire de contact :
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone (optionnel)</li>
              <li>Contenu de votre message</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Utilisation des données
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Les données collectées sont utilisées uniquement pour :
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
              <li>Répondre à vos demandes de contact</li>
              <li>Vous fournir des informations sur nos services</li>
              <li>Établir des devis personnalisés</li>
              <li>Améliorer la qualité de nos services</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Protection des données
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos 
              données personnelles contre tout accès non autorisé, modification, divulgation 
              ou destruction. Vos données ne sont jamais vendues, échangées ou louées à des tiers.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Conservation des données
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Vos données personnelles sont conservées pendant la durée nécessaire à la 
              réalisation des finalités pour lesquelles elles ont été collectées, conformément 
              aux exigences légales en vigueur.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Vos droits
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Conformément au Règlement Général sur la Protection des Données (RGPD), 
              vous disposez des droits suivants :
            </p>
            <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
              <li>Droit d&apos;accès à vos données personnelles</li>
              <li>Droit de rectification de vos données</li>
              <li>Droit à l&apos;effacement de vos données</li>
              <li>Droit à la limitation du traitement</li>
              <li>Droit à la portabilité de vos données</li>
              <li>Droit d&apos;opposition au traitement</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Pour exercer ces droits, contactez-nous à : 
              <a href="mailto:assist.confiance.pro@gmail.com" className="text-primary hover:underline ml-1">
                assist.confiance.pro@gmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Cookies
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ce site utilise uniquement des cookies techniques essentiels au bon fonctionnement 
              du site. Aucun cookie de traçage ou publicitaire n&apos;est utilisé.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Contact
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Pour toute question concernant cette politique de confidentialité ou vos données 
              personnelles, vous pouvez nous contacter à :
            </p>
            <p className="text-muted-foreground mt-4">
              <strong className="text-foreground">Email :</strong> assist.confiance.pro@gmail.com<br />
            </p>
          </section>
        </div>

        <p className="text-sm text-muted-foreground mt-12">
          Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </main>
  )
}
