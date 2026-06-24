import Link from "next/link"
import { FileText, Stethoscope, ArrowRight } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "Gestion Administrative",
    description: "Gestion et traitement des mails, création et suivi des dossiers, rédaction et mise en forme de documents, classement, archivage et relances administratives.",
  },
  {
    icon: Stethoscope,
    title: "Secrétariat Médical",
    description: "Retranscription audio et mise en forme de comptes rendus, gestion des dossiers patients, suivi et relances administratives, coordination avec les professionnels de santé.",
  },
]

export function ServicesPreview() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-coral uppercase tracking-wider mb-4">
            Mes services
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-marine text-balance">
            Des solutions adaptées à vos besoins
          </h2>
          <p className="mt-4 text-muted-foreground text-lg text-pretty">
            Je propose un accompagnement personnalisé pour vous libérer des contraintes administratives.
          </p>
        </div>

        <div className="grid md:grid-cols-2 max-w-4xl mx-auto gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-2xl p-6 shadow-sm border border-border hover:shadow-md hover:border-coral/30 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-marine/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-coral/15 transition-colors">
                <service.icon className="w-6 h-6 text-marine group-hover:text-coral transition-colors" />
              </div>
              <h3 className="font-heading text-lg font-bold text-marine mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="#prestations"
            className="group inline-flex items-center gap-2 text-coral font-semibold hover:text-coral/80 transition-colors"
          >
            Voir toutes mes prestations
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
