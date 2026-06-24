import Image from "next/image"
import { Award, Users, Heart, Target } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Bienveillance",
    description: "Une approche humaine et chaleureuse adaptée à chaque situation.",
  },
  {
    icon: Award,
    title: "Professionnalisme",
    description: "Un travail rigoureux, organisé et réalisé dans le respect de vos exigences.",
  },
  {
    icon: Users,
    title: "Écoute",
    description: "Une attention particulière à vos besoins et attentes spécifiques.",
  },
  {
    icon: Target,
    title: "Engagement",
    description: "Un accompagnement durable et une relation de confiance.",
  },
]

export function AboutSection() {
  return (
    <section id="a-propos" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[360px]">
              <div className="relative overflow-visible rounded-[2rem] shadow-xl">
                <Image
                  src="/photoID.png"
                  alt="Portrait de Vanessa, Assist & Confiance"
                  width={900}
                  height={1100}
                  className="w-full rounded-[2rem] object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-coral uppercase tracking-wider mb-4">
              À propos
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-marine mb-6 text-balance">
              Une assistante dédiée à votre réussite
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Forte de plus de 20 ans d&apos;expérience dans le secrétariat administratif et médical,
                j&apos;ai créé <strong className="text-foreground">ASSIST &amp; CONFIANCE</strong> avec une mission claire :
                vous offrir un soutien administratif fiable, rigoureux et personnalisé.
              </p>
              <p>
                Mon parcours m&apos;a permis d&apos;acquérir une solide expertise dans la gestion administrative et le secrétariat médical.
                Je comprends les défis quotidiens auxquels sont confrontés les professionnels de santé et les entreprises.
              </p>
              <p>
                Aujourd&apos;hui, je mets mes compétences à votre service pour vous libérer du temps,
                alléger votre charge administrative et vous permettre de vous concentrer pleinement sur votre cœur de métier.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-20">
          <h3 className="font-heading text-2xl font-bold text-marine text-center mb-10">
            Mes valeurs
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-coral/10">
                  <value.icon className="h-6 w-6 text-coral" />
                </div>

                <h4 className="font-semibold text-marine mb-2">
                  {value.title}
                </h4>

                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
