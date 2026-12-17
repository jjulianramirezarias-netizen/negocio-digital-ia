// Clara piloto: voz natural (texto ➜ audio) y oído (audio ➜ texto) para cualquier navegador del celular.
// Usa la IA incluida en Netlify (AI Gateway): OpenAI para voz/transcripción, Gemini como respaldo de transcripción.
const env = (k) => Netlify.env.get(k);
const b64ToBytes = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));

export default async (req) => {
  if (req.method !== "POST") return new Response("Solo POST", { status: 405 });
  const code = env("CLARA_CODE");
  if (code && req.headers.get("x-clara-code") !== code) return Response.json({ error: "codigo_invalido" }, { status: 401 });
  const body = await req.json();
  const { op, text, audio, mime = "audio/mp4" } = body;
  const oBase = (env("OPENAI_BASE_URL") || "https://api.openai.com/v1").replace(/\/$/, "");
  const oKey = env("OPENAI_API_KEY");

  if (op === "tts") {
    // Voz natural: ElevenLabs (clave ELEVENLABS_API_KEY y voz ELEVENLABS_VOICE_ID en Netlify)
    const xk = env("ELEVENLABS_API_KEY");
    if (!xk) return Response.json({ error: "sin_voz_natural" }, { status: 501 });
    const vid = env("ELEVENLABS_VOICE_ID") || "EXAVITQu4vr4xnSDxMaL";
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${vid}/stream?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": xk, "content-type": "application/json", accept: "audio/mpeg" },
      body: JSON.stringify({ text: String(text || "").slice(0, 1200), model_id: "eleven_flash_v2_5", language_code: "es", voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true, speed: 1.0 } }),
    });
    if (!r.ok) return Response.json({ error: "tts_" + r.status, detalle: (await r.text()).slice(0, 300) }, { status: 502 });
    return new Response(r.body, { headers: { "content-type": "audio/mpeg", "cache-control": "no-store" } });
  }
  if (op === "voces") {
    // Ayuda de configuración: voces de mujer en español latino de la biblioteca de ElevenLabs
    const xk = env("ELEVENLABS_API_KEY");
    if (!xk) return Response.json({ error: "sin_voz_natural" }, { status: 501 });
    const r = await fetch("https://api.elevenlabs.io/v1/shared-voices?page_size=30&gender=female&language=es&sort=usage_character_count_1y", { headers: { "xi-api-key": xk } });
    const j = await r.json();
    return Response.json((j.voices || []).map((v) => ({ id: v.voice_id, owner: v.public_owner_id, name: v.name, accent: v.accent, age: v.age, use: v.use_case, desc: (v.description || "").slice(0, 90) })));
  }
  if (op === "agregar") {
    const xk = env("ELEVENLABS_API_KEY");
    const { owner, id, name } = body;
    const r = await fetch(`https://api.elevenlabs.io/v1/voices/add/${owner}/${id}`, { method: "POST", headers: { "xi-api-key": xk, "content-type": "application/json" }, body: JSON.stringify({ new_name: name || "Clara" }) });
    return Response.json({ status: r.status, body: (await r.text()).slice(0, 300) });
  }
  if (op === "stt") {
    const bytes = b64ToBytes(audio || "");
    const ext = mime.includes("webm") ? "webm" : mime.includes("ogg") ? "ogg" : mime.includes("mpeg") ? "mp3" : "m4a";
    let err = "";
    const gKey = env("GEMINI_API_KEY");
    const gBase = (env("GOOGLE_GEMINI_BASE_URL") || "https://generativelanguage.googleapis.com").replace(/\/$/, "");
    if (gKey) {
      const pedir = (extra) => fetch(`${gBase}/v1beta/models/gemini-3-flash-preview:generateContent`, {
        method: "POST",
        headers: { "x-goog-api-key": gKey, "content-type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Transcribe exactamente lo que dice esta persona en español. Responde solo con el texto; si no hay voz, responde vacío." }, { inline_data: { mime_type: mime.split(";")[0], data: audio } }] }], ...extra }),
      });
      // sin "pensar": transcribir no lo necesita y así es mucho más rápido
      let r = await pedir({ generationConfig: { thinkingConfig: { thinkingLevel: "minimal" } } });
      if (r.status === 400) r = await pedir({});
      if (r.ok) { const j = await r.json(); return Response.json({ text: (j.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim(), via: "gemini" }); }
      err += " | gemini_" + r.status + " " + (await r.text()).slice(0, 200);
    }
    return Response.json({ error: "stt_fallo", detalle: err }, { status: 502 });
  }
  return Response.json({ error: "op" }, { status: 400 });
};

export const config = { path: "/api/voz" };
