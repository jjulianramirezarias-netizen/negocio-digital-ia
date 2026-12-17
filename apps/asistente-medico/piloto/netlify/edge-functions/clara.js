// Clara piloto: puente seguro entre el celular y la IA de Claude.
// La clave ANTHROPIC_API_KEY y el código CLARA_CODE viven en Netlify (variables de entorno).
import Anthropic from "@anthropic-ai/sdk";

export default async (req) => {
  if (req.method !== "POST") return new Response("Solo POST", { status: 405 });
  const code = Netlify.env.get("CLARA_CODE");
  if (code && req.headers.get("x-clara-code") !== code) {
    return Response.json({ error: "codigo_invalido" }, { status: 401 });
  }
  // Con la IA de Netlify (AI Gateway) Netlify pone la clave y la dirección solas; si hay clave propia, se usa esa.
  const apiKey = Netlify.env.get("ANTHROPIC_API_KEY");
  const baseURL = Netlify.env.get("ANTHROPIC_BASE_URL");
  if (!apiKey) return Response.json({ error: "falta_api_key" }, { status: 500 });

  const { system, messages, tools = [], web = false, container, model: pedido, voz = false } = await req.json();
  const MODELOS = ["claude-opus-5-5", "claude-sonnet-5-5", "claude-haiku-5-5"];
  const model = MODELOS.includes(pedido) ? pedido : (Netlify.env.get("CLARA_MODEL") || "claude-opus-5-5");
  const T = tools.map((t) => ({ name: t.name, description: t.description, input_schema: t.input_schema || { type: "object" } }));
  if (web) T.push({ type: "web_search_20260318", name: "web_search", max_uses: 3 });

  const client = new Anthropic({ apiKey, ...(baseURL ? { baseURL } : {}) });
  const params = {
    model,
    max_tokens: voz ? 1500 : 8000,
    ...(model === "claude-sonnet-5-5" ? { thinking: { type: "between_tools" } } : {}),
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
        const sinWeb = { ...params, tools: (params.tools || []).filter((t) => !t.type) };
        if (!sinWeb.tools.length) delete sinWeb.tools;
        const intentos = [
          () => client.beta.messages.stream({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" }),
          () => client.messages.stream(params),
          () => client.messages.stream(sinWeb),
        ];
        let ultimo;
        for (const crear of intentos) {
          try {
            const stream = crear();
            stream.on("text", (d) => send({ t: "text", d }));
            send({ t: "final", m: await stream.finalMessage() });
            ultimo = null;
            break;
          } catch (e) {
            ultimo = e;
            if (e?.status !== 400 && e?.status !== 404 && e?.status !== 422) break;
          }
        }
        if (ultimo) throw ultimo;
      } catch (e) {
        send({ t: "error", status: e?.status || 500, msg: String(e?.message || e) });
      }
      ctrl.close();
    },
  });
  return new Response(body, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store" } });
};

export const config = { path: "/api/clara" };
