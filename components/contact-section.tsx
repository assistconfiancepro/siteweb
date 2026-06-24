"use client"

import { useState } from "react"
import { Mail, MapPin, Send, CheckCircle } from "lucide-react"

function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.49 0-1.956.93-1.956 1.886v2.265h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
    </svg>
  )
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  )
}

function LinkedInIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  )
}

export function ContactSection() {
  const [formState, setFormState] = useState({
    nom: "",
    email: "",
    telephone: "",
    sujet: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setIsSubmitting(true)

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formState.nom,
          email: formState.email,
          phone: formState.telephone,
          subject: formState.sujet,
          message: formState.message,
        }),
      })

      if (!response.ok) {
        throw new Error("Erreur envoi")
      }

      setIsSubmitted(true)

      setFormState({
        nom: "",
        email: "",
        telephone: "",
        sujet: "",
        message: "",
      })

      setTimeout(() => setIsSubmitted(false), 5000)
    } catch (error) {
      console.error(error)
      alert("Une erreur est survenue lors de l'envoi du message.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-coral uppercase tracking-wider mb-4">Contact</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-marine text-balance">
            Parlons de votre projet
          </h2>
          <p className="mt-4 text-muted-foreground text-lg text-pretty">
            Une question ? Un projet ? N&apos;hésitez pas à me contacter.
            Je vous réponds dans les plus brefs délais.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-heading text-xl font-bold text-marine mb-6">Coordonnées</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-marine/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-5 h-5 text-marine" />
                  </div>
                  <div>
                    <p className="font-semibold text-marine">Email</p>
                    <a
                      href="mailto:assist.confiance.pro@gmail.com"
                      className="text-muted-foreground hover:text-sage transition-colors"
                    >
                      assist.confiance.pro@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-sage/15 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <p className="font-semibold text-marine">Localisation</p>
                    <p className="text-muted-foreground">France - Services à distance</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-lg font-bold text-marine mb-4">Suivez-moi</h3>
              <div className="flex gap-3">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-marine/10 rounded-lg flex items-center justify-center hover:bg-sage/15 transition-colors group" aria-label="LinkedIn">
                  <LinkedInIcon className="w-5 h-5 text-marine group-hover:text-sage transition-colors" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-marine/10 rounded-lg flex items-center justify-center hover:bg-sage/15 transition-colors group" aria-label="Facebook">
                  <FacebookIcon className="w-5 h-5 text-marine group-hover:text-sage transition-colors" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-marine/10 rounded-lg flex items-center justify-center hover:bg-sage/15 transition-colors group" aria-label="Instagram">
                  <InstagramIcon className="w-5 h-5 text-marine group-hover:text-sage transition-colors" />
                </a>
              </div>
            </div>
            <p className="mt-6 inline-flex items-center rounded-full bg-sage/10 px-4 py-2 text-sm font-medium text-sage">
              ✓ Devis gratuit et sans engagement
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-card rounded-2xl p-8 shadow-sm border border-border">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-sage/15 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-sage" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-marine mb-2">Message envoyé !</h3>
                  <p className="text-muted-foreground">
                    Merci pour votre message. Je vous répondrai dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="nom" className="block text-sm font-medium text-foreground mb-2">Nom complet *</label>
                      <input type="text" id="nom" name="nom" required value={formState.nom} onChange={handleChange} className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-colors" placeholder="Votre nom" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email *</label>
                      <input type="email" id="email" name="email" required value={formState.email} onChange={handleChange} className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-colors" placeholder="votre@email.fr" />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="telephone" className="block text-sm font-medium text-foreground mb-2">Téléphone</label>
                      <input type="tel" id="telephone" name="telephone" value={formState.telephone} onChange={handleChange} className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-colors" placeholder="Votre numéro" />
                    </div>
                    <div>
                      <label htmlFor="sujet" className="block text-sm font-medium text-foreground mb-2">Sujet *</label>
                      <select id="sujet" name="sujet" required value={formState.sujet} onChange={handleChange} className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-colors">
                        <option value="">Choisir un sujet</option>
                        <option value="devis">Demande de devis</option>
                        <option value="information">Demande d&apos;information</option>
                        <option value="administratif">Gestion administrative</option>
                        <option value="medical">Secrétariat médical</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message *</label>
                    <textarea id="message" name="message" required rows={5} value={formState.message} onChange={handleChange} className="w-full px-4 py-3 bg-background border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sage/20 focus:border-sage transition-colors resize-none" placeholder="Décrivez votre projet ou votre demande..." />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-sage px-8 py-3.5 text-base font-medium text-white shadow-sm hover:bg-sage/90 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200">
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer le message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
