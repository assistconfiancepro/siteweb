import Image from "next/image"
import { FileText, Stethoscope } from "lucide-react"

const prestations = [
  {
    icon: FileText,
    title: "Gestion Administrative",
    description:
      "Gestion et traitement des mails, création et suivi des dossiers, rédaction et mise en forme de documents, classement, archivage et relances administratives.",
  },
  {
    icon: Stethoscope,
    title: "Secrétariat Médical",
    description:
      "Retranscription audio et mise en forme de comptes rendus, gestion des dossiers patients, suivi et relances administratives, coordination avec les professionnels de santé.",
  },
]

export function PrestationsSection() {
  return (
    <section id="prestations" className="relative overflow-hidden bg-secondary/30 py-24">
      <div className="pointer-events-none absolute left-0 bottom-0 h-80 w-40 opacity-20">
        <div className="h-full w-full rounded-r-full border border-border/40" />
      </div>

      <div className="pointer-events-none absolute right-0 top-24 h-96 w-40 opacity-20">
        <div className="h-full w-full rounded-l-full border border-border/40" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-sage">
            Mes services
          </p>

          <h2 className="font-heading text-4xl font-bold leading-tight text-marine md:text-6xl">
            Des solutions
            <br />
            adaptées à vos besoins
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-foreground">
            Je propose un{" "}
            <span className="font-semibold text-coral">
              accompagnement personnalisé
            </span>{" "}
            pour vous libérer des contraintes administratives.
          </p>

          <div className="mt-8 flex justify-center gap-3">
            <span className="h-3 w-3 rounded-full bg-coral" />
            <span className="h-3 w-3 rounded-full bg-sage" />
            <span className="h-3 w-3 rounded-full bg-marine" />
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Image
            src="/illustration-bureau.png"
            alt="Organisation administrative"
            width={900}
            height={500}
            className="w-full max-w-[520px] object-contain mix-blend-multiply"
          />
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-10 md:grid-cols-2">
          {prestations.map((prestation) => (
            <article
              key={prestation.title}
              className="rounded-3xl border border-border bg-card/90 p-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-[#f4eee6]">
                <prestation.icon className="h-12 w-12 text-sage" />
              </div>

              <h3 className="font-heading text-2xl font-bold text-sage md:text-3xl">
                {prestation.title}
              </h3>

              <div className="mx-auto my-6 h-0.5 w-12 bg-coral" />

              <p className="mx-auto max-w-md text-base leading-8 text-foreground">
                {prestation.description}
              </p>

              <div className="mt-8 flex justify-center gap-2">
                <span className="h-2 w-2 rounded-full bg-coral" />
                <span className="h-2 w-2 rounded-full bg-coral" />
                <span className="h-2 w-2 rounded-full bg-coral" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}