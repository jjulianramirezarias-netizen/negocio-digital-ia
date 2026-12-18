// Clara piloto: voz natural (texto ➜ audio) y oído (audio ➜ texto) para cualquier navegador del celular.
// Usa la IA incluida en Netlify (AI Gateway): OpenAI para voz/transcripción, Gemini como respaldo de transcripción.
const env = (k) => Netlify.env.get(k);
const bytesToB64 = (u) => { let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s); };

export default async (req) => {
  const tIni = Date.now();
  if (req.method !== "POST") return new Response("Solo POST", { status: 405 });
  const code = env("CLARA_CODE");
  if (code && req.headers.get("x-clara-code") !== code) return Response.json({ error: "codigo_invalido" }, { status: 401 });
  // audio crudo (más rápido: sin base64 en el celular) o JSON como antes
  const ct = req.headers.get("content-type") || "";
  const crudo = /^audio\//.test(ct);
  const body = crudo ? { op: new URL(req.url).searchParams.get("op") || "stt", mime: ct, audio: bytesToB64(new Uint8Array(await req.arrayBuffer())) } : await req.json();
  const { op, text, audio, mime = "audio/mp4" } = body;
  if (op === "ping") return Response.json({ ok: true });
  // eventos del celular para diagnosticar trabas (solo estados y tiempos, nunca lo que la persona dice)
  if (op === "log") { const ev = Array.isArray(body.ev) ? body.ev.slice(0, 80) : []; console.log("CLARA_LOG " + JSON.stringify({ sid: String(body.sid || "").slice(0, 8), ua: String(body.ua || "").slice(0, 40), ev })); return Response.json({ ok: true }); }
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
      body: JSON.stringify({ text: String(text || "").slice(0, 1200), model_id: "eleven_flash_v2_5", language_code: "es", voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true, speed: 1.12 } }),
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
    const t0 = Date.now();
    const gKey = env("GEMINI_API_KEY");
    const gBase = (env("GOOGLE_GEMINI_BASE_URL") || "https://generativelanguage.googleapis.com").replace(/\/$/, "");
    if (!gKey) return Response.json({ error: "stt_sin_clave" }, { status: 502 });
    const model = env("STT_MODEL") || "gemini-3-flash-preview";
    const prompt = "Transcribe literalmente las palabras habladas en este audio (casi siempre español de Colombia; si es otro idioma, transcríbelo en ese idioma). Responde solo con la transcripción, sin comillas ni comentarios. Si de verdad no hay ninguna palabra hablada, responde: [silencio]";
    const pedir = (extra, signal) => fetch(`${gBase}/v1beta/models/${model}:generateContent`, {
      method: "POST", signal,
      headers: { "x-goog-api-key": gKey, "content-type": "application/json" },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }, { inline_data: { mime_type: mime.split(";")[0], data: audio } }] }], ...extra }),
    });
    const leer = async (r) => { const j = await r.json(); return (j.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim(); };
    // sin "pensar" (transcribir no lo necesita). Si la primera no contesta en 0,9 s, se lanza una segunda igual y gana la primera que llegue.
    const cfg = { generationConfig: { temperature: 0, maxOutputTokens: 300, thinkingConfig: { thinkingLevel: "minimal" } } };
    const ctl = new AbortController();
    const corte = setTimeout(() => ctl.abort(), 7000); // nunca esperar más de 7 s al oído
    const una = async () => { let r = await pedir(cfg, ctl.signal); if (r.status === 400) r = await pedir({}, ctl.signal); if (!r.ok) throw new Error("gemini_" + r.status + " " + (await r.text()).slice(0, 200)); return leer(r); };
    try {
      const a = una();
      const b = new Promise((ok, ko) => setTimeout(() => una().then(ok, ko), 900));
      let t = await Promise.any([a, b]);
      ctl.abort(); clearTimeout(corte);
      if (/^\[?silencio\]?\.?$/i.test(t)) t = "";
      return Response.json({ text: t, via: "gemini", ms: Date.now() - t0, subida: t0 - tIni });
    } catch (e) {
      clearTimeout(corte);
      return Response.json({ error: "stt_fallo", detalle: String(e?.errors?.[0]?.message || e?.message || e).slice(0, 300) }, { status: 502 });
    }
  }
  return Response.json({ error: "op" }, { status: 400 });
};

export const config = { path: "/api/voz" };
