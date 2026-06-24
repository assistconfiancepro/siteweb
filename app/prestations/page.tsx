import { FileText, Stethoscope, Mail, UserRound } from "lucide-react"

const prestations = [
  {
    icon: FileText,
    title: "Gestion Administrative Complète",
    description:
      "Déléguer l'ensemble de vos tâches administratives pour vous concentrer sur l'essentiel.",
    items: [
      "Traitement et rédaction de courriers",
      "Classement et archivage numérique",
      "Création et mise en forme de documents",
      "Suivi et relance des dossiers",
      "Gestion des emails et correspondances",
    ],
  },
  {
    icon: Stethoscope,
    title: "Secrétariat Médical Spécialisé",
    description:
      "Un accompagnement dédié aux professionnels de santé avec une expertise du milieu médical.",
    items: [
      "Transcription de comptes rendus médicaux",
      "Gestion des dossiers patients",
      "Coordination avec laboratoires et spécialistes",
      "Traitement des feuilles de soins",
      "Respect strict de la confidentialité",
    ],
  },
  {
    icon: Mail,
    title: "Gestion des Emails",
    description:
      "Un traitement efficace de votre messagerie pour ne rien laisser passer.",
    items: [
      "Tri et classement des emails",
      "Réponse aux demandes courantes",
      "Mise en place de règles de gestion",
      "Alerte pour les emails urgents",
      "Archivage organisé",
    ],
  },
  {
    icon: UserRound,
    title: "Accompagnement Personnalisé",
    description:
      "Des solutions sur mesure adaptées à vos besoins spécifiques.",
    items: [
      "Audit de vos besoins administratifs",
      "Proposition de solutions adaptées",
      "Mise en place de procédures",
      "Suivi et ajustement régulier",
    ],
  },
]

export default function PrestationsPage() {
  return (
    <main className="min-h-screen bg-secondary/30">
      <section className="relative overflow-hidden py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-sage">
              Mes services
            </p>

            <h1 className="font-heading text-4xl font-bold leading-tight text-marine md:text-6xl">
              Des accompagnements adaptés à chaque besoin
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-foreground">
              Chaque prestation est personnalisable selon vos attentes.
              <br />
              Contactez-moi pour un{" "}
              <span className="font-semibold text-coral">
                devis gratuit et sans engagement.
              </span>
            </p>

            <div className="mt-8 flex justify-center gap-3">
              <span className="h-3 w-3 rounded-full bg-coral" />
              <span className="h-3 w-3 rounded-full bg-sage" />
              <span className="h-3 w-3 rounded-full bg-marine" />
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {prestations.map((prestation) => (
              <article
                key={prestation.title}
                className="flex h-full flex-col rounded-3xl border border-border bg-card/90 p-8 shadow-sm"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#f4eee6]">
                  <prestation.icon className="h-10 w-10 text-sage" />
                </div>

                <h2 className="text-center font-heading text-2xl font-bold text-sage">
                  {prestation.title}
                </h2>

                <div className="mx-auto my-5 h-0.5 w-10 bg-coral" />

                <p className="mb-6 text-center text-sm leading-7 text-foreground">
                  {prestation.description}
                </p>

                <ul className="space-y-3 text-sm text-foreground">
                  {prestation.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-coral">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto pt-8 text-center text-sm">
                  Tarif :{" "}
                  <span className="font-semibold text-coral">Sur devis</span>
                </p>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl border border-border bg-card/70 p-8 text-center shadow-sm md:flex-row md:text-left">
            <div>
              <h2 className="font-heading text-2xl font-bold text-marine">
                Besoin d’une prestation sur mesure ?
              </h2>
              <p className="mt-2 text-muted-foreground">
                Contactez-moi pour discuter de vos besoins et obtenir une
                proposition personnalisée.
              </p>
            </div>

            <a
              href="/#contact"
              className="inline-flex rounded-full bg-coral px-8 py-4 font-semibold text-white shadow-sm transition hover:bg-coral/90"
            >
              Demander un devis gratuit
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}