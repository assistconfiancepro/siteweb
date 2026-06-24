import Link from "next/link"

const navigation = {
  main: [
    { name: "Accueil", href: "#accueil" },
    { name: "À propos", href: "#a-propos" },
    { name: "Prestations", href: "#prestations" },
    { name: "Contact", href: "#contact" },
  ],
  legal: [
    { name: "Mentions légales", href: "/mentions-legales" },
    { name: "Politique de confidentialité", href: "/confidentialite" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-marine text-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <Link href="#accueil" className="font-heading text-xl font-bold">
              ASSIST <span className="text-coral">&amp;</span> CONFIANCE
            </Link>
            <p className="mt-4 text-sm text-background/70 leading-relaxed max-w-xs">
              Secrétariat administratif et médical à distance pour les professionnels de santé et les entreprises.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Informations légales</h3>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10">
          <p className="text-center text-sm text-background/60">
            © {new Date().getFullYear()} ASSIST &amp; CONFIANCE. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
