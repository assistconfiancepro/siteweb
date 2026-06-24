import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Shield, Clock, Heart } from "lucide-react"

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center pt-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-coral/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-sage/10 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text content */}
          <div className="text-center lg:text-left pt-8 lg:pt-20">
            <p className="text-sm font-semibold text-sage uppercase tracking-wider mb-4">
              Secrétariat Administratif &amp; Médical à Distance
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-5xl font-semibold text-marine leading-[1.08] tracking-tight max-w-[720px] mx-auto lg:mx-0">
              <span className="block whitespace-nowrap">
                Votre sérénité administrative,
              </span>
              <span className="block">
                ma priorité
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 text-pretty">
              Je vous accompagne dans la gestion de vos tâches administratives et médicales, 
              pour que vous puissiez vous concentrer sur l&apos;essentiel : votre métier et vos patients.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#prestations"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral px-6 py-3.5 text-base font-medium text-accent-foreground shadow-lg hover:bg-coral/90 transition-all duration-200"
              >
                Découvrir mes services
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#a-propos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-marine/20 bg-background px-6 py-3.5 text-base font-medium text-marine hover:bg-secondary transition-all duration-200"
              >
                En savoir plus
              </Link>
            </div>
          </div>

          {/* Visual element */}
          <div className="relative">
            {/* Logo showcase */}
            <div className="relative p-4 lg:p-8">
              <div className="absolute -top-10 right-8 w-40 h-40 bg-coral/10 rounded-full blur-3xl" />
              <div className="absolute bottom-16 left-4 w-44 h-44 bg-sage/15 rounded-full blur-3xl" />

              <div className="mb-10 flex justify-center">
                <Image
                  src="/logo-assist-confiance.png"
                  alt="Assist & Confiance"
                  width={450}
                  height={450}
                  className="w-full max-w-[420px] object-contain"
                  priority
                />
              </div>

              <div className="relative space-y-4">
                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-2xl">
                  <div className="flex-shrink-0 w-12 h-12 bg-marine/10 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-marine" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-marine">Confidentialité garantie</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Vos données sont protégées avec le plus grand soin
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-2xl">
                  <div className="flex-shrink-0 w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-coral" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-marine">Réactivité assurée</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Réponse rapide et suivi personnalisé de vos demandes
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-secondary/50 rounded-2xl">
                  <div className="flex-shrink-0 w-12 h-12 bg-sage/15 rounded-xl flex items-center justify-center">
                    <Heart className="w-6 h-6 text-sage" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-marine">Accompagnement humain</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Une relation de confiance au cœur de mes services
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
