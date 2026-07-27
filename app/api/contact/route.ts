import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

type ContactPayload = {
  nombre?: string;
  correo?: string;
  telefono?: string;
  tipo?: string;
  mensaje?: string;
};

export async function POST(request: Request) {
  try {
    const data: ContactPayload = await request.json();

    if (!data.nombre || !data.correo || !data.telefono) {
      return NextResponse.json({ error: "Faltan campos requeridos." }, { status: 400 });
    }

    const timestamp = new Date().toISOString();
    const newEntry = { id: Date.now().toString(), timestamp, ...data };

    // 1. Guardado local en el servidor (archivo data/solicitudes.json)
    try {
      const dataDir = path.join(process.cwd(), "data");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const filePath = path.join(dataDir, "solicitudes.json");
      let currentData: any[] = [];
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        currentData = JSON.parse(fileContent || "[]");
      }
      currentData.push(newEntry);
      fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2), "utf-8");
    } catch (err) {
      console.error("Error al guardar la solicitud localmente en el servidor:", err);
    }

    // 2. Envío por correo vía SMTP propio (sin intermediarios ni SaaS externos)
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_RECEIVER || "contacto@lexiaconsultores.com";

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });

        await transporter.sendMail({
          from: `"${data.nombre}" <${smtpUser}>`,
          to: toEmail,
          replyTo: data.correo,
          subject: `Nueva solicitud de asesoría - ${data.nombre} (${data.tipo || "General"})`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #1f2937;">
              <h2 style="color: #0b1e36;">Nueva solicitud de asesoría recibida</h2>
              <hr style="border: 1px solid #e5e7eb; margin-bottom: 20px;" />
              <p><strong>Nombre:</strong> ${data.nombre}</p>
              <p><strong>Correo:</strong> ${data.correo}</p>
              <p><strong>Teléfono:</strong> ${data.telefono}</p>
              <p><strong>Tipo de consulta:</strong> ${data.tipo || "No especificado"}</p>
              <p><strong>Mensaje:</strong></p>
              <blockquote style="background: #f3f4f6; padding: 15px; border-left: 4px solid #a9834f; margin: 0;">
                ${data.mensaje ? data.mensaje.replace(/\n/g, "<br/>") : "Sin mensaje adicional"}
              </blockquote>
              <p style="font-size: 12px; color: #6b7280; margin-top: 30px;">Recibido el: ${new Date().toLocaleString("es-CO")}</p>
            </div>
          `,
        });
      } catch (mailError: any) {
        console.warn(
          "La solicitud fue guardada en data/solicitudes.json, pero el envío de correo falló (probablemente requiere una 'Contraseña de aplicación' de Google):",
          mailError?.message || mailError
        );
      }
    } else {
      console.log("Solicitud guardada correctamente en el servidor local (data/solicitudes.json):", newEntry);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error al procesar la solicitud:", error);
    return NextResponse.json({ error: "Error interno al procesar la solicitud." }, { status: 500 });
  }
}
