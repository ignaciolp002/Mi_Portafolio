import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Por favor ingresa un nombre válido." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Por favor ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        {
          ok: false,
          message: "El mensaje debe tener al menos 10 caracteres.",
        },
        { status: 400 }
      );
    }

    // Hook ready for Resend / SMTP / webhook integration via env vars
    return NextResponse.json(
      {
        ok: true,
        message: `¡Gracias, ${name}! Tu mensaje fue recibido. Para respuesta inmediata también puedes escribir a ignaciolp002@gmail.com.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Formato de solicitud inválido." },
      { status: 400 }
    );
  }
}
