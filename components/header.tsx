"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const navigation = [
  { name: "Accueil", href: "#accueil" },
  { name: "À propos", href: "#a-propos" },
  { name: "Prestations", href: "#prestations" },
  { name: "Contact", href: "#contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/70">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="#accueil" className="-m-1.5 flex items-center p-1.5" aria-label="Accueil ASSIST & CONFIANCE">
            <Image
              src="/logo-v4.png"
              alt="Logo ASSIST & CONFIANCE"
              width={56}
              height={56}
              className="h-12 w-12 rounded-full object-cover"
              priority
            />
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Ouvrir le menu</span>
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-sage transition-colors duration-200"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link
            href="#contact"
            className="rounded-full bg-sage px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-sage/90 transition-all duration-200"
          >
            Me contacter
          </Link>
        </div>
      </nav>

      <div className={`lg:hidden ${mobileMenuOpen ? "block" : "hidden"}`}>
        <div className="space-y-1 px-6 pb-4 pt-2 bg-background border-t border-border">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block rounded-lg px-3 py-2 text-base font-medium text-foreground/80 hover:bg-secondary hover:text-sage transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4">
            <Link
              href="#contact"
              className="block w-full rounded-full bg-sage px-5 py-2.5 text-center text-sm font-medium text-white shadow-sm hover:bg-sage/90 transition-all duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Me contacter
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
