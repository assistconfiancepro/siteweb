import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { name, email, phone, subject, message } = await request.json()

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Champs obligatoires manquants." },
        { status: 400 }
      )
    }

    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL!,
      to: [process.env.CONTACT_TO_EMAIL!],
      replyTo: email,
      subject: `Nouveau message site - ${subject}`,
      html: `
        <h2>Nouveau message depuis le site Assist & Confiance</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Téléphone :</strong> ${phone || "Non renseigné"}</p>
        <p><strong>Sujet :</strong> ${subject}</p>
        <hr />
        <p><strong>Message :</strong></p>
        <p>${String(message).replace(/\n/g, "<br />")}</p>
      `,
    })

    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL!,
      to: [email],
      subject: "Votre demande a bien été reçue",
      html: `
        <p>Bonjour ${name},</p>

        <p>
          Je vous remercie pour votre message.
          Votre demande a bien été reçue et sera traitée dans les meilleurs délais.
        </p>

        <hr />

        <h3>Récapitulatif de votre demande</h3>

        <p>
          <strong>Sujet :</strong> ${subject}
        </p>

        <p>
          <strong>Message :</strong><br />
          ${String(message).replace(/\n/g, "<br />")}
        </p>

        <hr />

        <p>
          Bien cordialement,
        </p>

        <p>
          <strong>Vanessa MAYLIN</strong><br />
          Assist & Confiance
        </p>
      `,
    })

    if (error) {
      return NextResponse.json({ error }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur." },
      { status: 500 }
    )
  }
}