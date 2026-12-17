// Clara piloto: puente seguro entre el celular y la IA de Claude.
// La clave ANTHROPIC_API_KEY y el código CLARA_CODE viven en Netlify (variables de entorno).
import Anthropic from "npm:@anthropic-ai/sdk";

export default async (req) => {
  if (req.method !== "POST") return new Response("Solo POST", { status: 405 });
  const code = Netlify.env.get("CLARA_CODE");
  if (code && req.headers.get("x-clara-code") !== code) {
    return Response.json({ error: "codigo_invalido" }, { status: 401 });
  }
  const apiKey = Netlify.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return Response.json({ error: "falta_api_key" }, { status: 500 });

  const { system, messages, tools = [], web = false, container } = await req.json();
  const T = tools.map((t) => ({ name: t.name, description: t.description, input_schema: t.input_schema || { type: "object" } }));
  if (web) T.push({ type: "web_search_20260318", name: "web_search", max_uses: 3 });

  const client = new Anthropic({ apiKey });
  const params = {
    model: "claude-opus-5-5",
    max_tokens: 8000,
    output_config: { effort: "low" }, // conversación por voz: respuestas rápidas
    system,
    messages,
    ...(T.length ? { tools: T } : {}),
    ...(container ? { container } : {}),
  };

  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(ctrl) {
      const send = (o) => ctrl.enqueue(enc.encode(JSON.stringify(o) + "\n"));
      try {
        let stream;
        try {
          // Respaldo automático si el modelo declina una solicitud (refusal)
          stream = client.beta.messages.stream({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });
          stream.on("text", (d) => send({ t: "text", d }));
          send({ t: "final", m: await stream.finalMessage() });
        } catch (e) {
          if (e?.status !== 400) throw e;
          stream = client.messages.stream(params);
          stream.on("text", (d) => send({ t: "text", d }));
          send({ t: "final", m: await stream.finalMessage() });
        }
      } catch (e) {
        send({ t: "error", status: e?.status || 500, msg: String(e?.message || e) });
      }
      ctrl.close();
    },
  });
  return new Response(body, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store" } });
};

export const config = { path: "/api/clara" };
