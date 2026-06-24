import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = {
  title: "Mentions Légales | ASSIST & CONFIANCE",
  description: "Mentions légales du site ASSIST & CONFIANCE - Secrétariat administratif et médical à distance",
}

export default function MentionsLegales() {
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
          Mentions Légales
        </h1>

        <div className="prose prose-neutral max-w-none space-y-8">
          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Éditeur du site
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Vanessa MAYLIN</strong><br />
              31600 SEYSSES<br />
              France
            </p>

            <p className="text-muted-foreground leading-relaxed mt-4">
              <strong className="text-foreground">Email :</strong> assist.confiance.pro@gmail.com<br />
              <strong className="text-foreground">SIRET :</strong> 10639919900012
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Hébergement
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Ce site est hébergé par :<br />
              <strong className="text-foreground">Vercel Inc.</strong><br />
              340 S Lemon Ave #4133<br />
              Walnut, CA 91789<br />
              États-Unis
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Propriété intellectuelle
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              L&apos;ensemble des contenus présents sur ce site (textes, images, graphismes, logo, icônes) 
              sont la propriété exclusive d&apos;ASSIST &amp; CONFIANCE, sauf mention contraire. 
              Toute reproduction, distribution, modification, adaptation, retransmission ou publication, 
              même partielle, de ces différents éléments est strictement interdite sans l&apos;accord 
              exprès par écrit d&apos;ASSIST &amp; CONFIANCE.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Limitation de responsabilité
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Les informations contenues sur ce site sont aussi précises que possible et le site 
              est périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, 
              des omissions ou des lacunes. Si vous constatez une lacune, erreur ou ce qui paraît 
              être un dysfonctionnement, merci de bien vouloir le signaler par email en décrivant 
              le problème de la manière la plus précise possible.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">
              Droit applicable
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Le présent site et les présentes mentions légales sont soumis au droit français. 
              En cas de litige, les tribunaux français seront seuls compétents.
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
