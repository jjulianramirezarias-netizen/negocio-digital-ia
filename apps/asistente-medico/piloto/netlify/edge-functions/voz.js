// Clara piloto: voz natural (texto ➜ audio) y oído (audio ➜ texto) para cualquier navegador del celular.
// Usa la IA incluida en Netlify (AI Gateway): OpenAI para voz/transcripción, Gemini como respaldo de transcripción.
const env = (k) => Netlify.env.get(k);
const b64ToBytes = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));

export default async (req) => {
  if (req.method !== "POST") return new Response("Solo POST", { status: 405 });
  const code = env("CLARA_CODE");
  if (code && req.headers.get("x-clara-code") !== code) return Response.json({ error: "codigo_invalido" }, { status: 401 });
  const { op, text, audio, mime = "audio/mp4" } = await req.json();
  const oBase = (env("OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/$/, "");
  const oKey = env("OPENAI_API_KEY");

  if (op === "tts") {
    if (!oKey) return Response.json({ error: "sin_openai" }, { status: 501 });
    const r = await fetch(`${oBase}/audio/speech`, {
      method: "POST",
      headers: { authorization: `Bearer ${oKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts", voice: "nova", input: String(text || "").slice(0, 1500), response_format: "mp3",
        instructions: "Voz de mujer cálida y tranquila, español latinoamericano neutro, sin acento de España, ritmo pausado y claro para adultos mayores.",
      }),
    });
    if (!r.ok) return Response.json({ error: "tts_" + r.status, detalle: (await r.text()).slice(0, 300) }, { status: 502 });
    return new Response(r.body, { headers: { "content-type": "audio/mpeg", "cache-control": "no-store" } });
  }

  if (op === "stt") {
    const bytes = b64ToBytes(audio || "");
    const ext = mime.includes("webm") ? "webm" : mime.includes("ogg") ? "ogg" : mime.includes("mpeg") ? "mp3" : "m4a";
    let err = "";
    const gKey = env("GEMINI_API_KEY");
    const gBase = (env("GOOGLE_GEMINI_BASE_URL") || "https://generativelanguage.googleapis.com").replace(/\/$/, "");
    if (gKey) {
      const r = await fetch(`${gBase}/v1beta/models/gemini-3-flash-preview:generateContent`, {
        method: "POST",
        headers: { "x-goog-api-key": gKey, "content-type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Transcribe exactamente lo que dice esta persona en español. Responde solo con el texto; si no hay voz, responde vacío." }, { inline_data: { mime_type: mime.split(";")[0], data: audio } }] }] }),
      });
      if (r.ok) { const j = await r.json(); return Response.json({ text: (j.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim(), via: "gemini" }); }
      err += " | gemini_" + r.status + " " + (await r.text()).slice(0, 200);
    }
    return Response.json({ error: "stt_fallo", detalle: err }, { status: 502 });
  }
  return Response.json({ error: "op" }, { status: 400 });
};

export const config = { path: "/api/voz" };
