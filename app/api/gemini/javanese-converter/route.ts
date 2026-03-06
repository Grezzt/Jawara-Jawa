// @/app/api/gemini/javanese-converter/route.ts
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Pesan tidak boleh kosong" }, { status: 400 });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY!,
    });

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        temperature: 0.1,
        // maxOutputTokens: 512,
      },
      contents: `
        Konversikan bahasa Jawa Ngoko menjadi bahasa Jawa Krama Alus.
        Berikan ONLY hasil terjemahan tanpa penjelasan tambahan.

        Contoh:
        ngoko: "kowe lagi ngopo?"
        krama: "panjenengan nembe nopo?"

        Kalimat:
        "${message}"

        Jangan berikan penjelasan apapun, hanya balas dengan kalimat terjemahan saja.
      `,
    });

    const converted = result.text?.trim().replace(/^"|"$/g, ""); // <-- ini kunci

    return NextResponse.json({
      converted,
    });

  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
