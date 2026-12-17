# WhatsApp: cómo la asistente hace los trámites por la persona
Fecha: 2026-12-17. Hoy las EPS atienden mucho por WhatsApp: Sura (317 518 0237), Nueva EPS (321 445 9657) y los gestores de farmacia. La gente se pierde entre menús de bots, fotos y números de autorización.

## Lo que NO se puede (y por qué)
- **Leer o escribir el WhatsApp personal de la persona de forma automática.** WhatsApp no tiene API para cuentas personales. Automatizarlo con robots (accesibilidad, clics automáticos o apps "mod") va contra sus condiciones: **la cuenta de la persona puede quedar bloqueada**. En iPhone, además, el sistema no lo permite.
- Por eso la app **no se mete** en el WhatsApp de la persona. Hace todo lo demás y deja a la persona solo un toque: **Enviar**.

## Recomendado: tres caminos que sí funcionan
### 1. Copiloto de WhatsApp (v1, Android y iPhone)
1. La persona dice: "pídeme la autorización de la resonancia".
2. La asistente arma el mensaje exacto que pide el bot de la EPS: cédula, tipo de trámite y texto. Prepara también la foto de la orden.
3. Abre WhatsApp en el chat de la EPS con el texto ya escrito (enlace `wa.me/57número?text=…`). En Android, además, deja la foto adjunta lista (compartir directo al chat).
4. La persona toca **Enviar**. Si el bot muestra un menú, la asistente le dice en voz alta qué número responder: "escribe 2".
5. Cuando la EPS responde, la persona hace un **pantallazo** o **reenvía** la respuesta a la app (botón compartir ➜ Asistente). La IA lo lee: número de autorización, IPS, fecha y estado. Lo guarda en la pestaña correcta y crea el recordatorio.

### 2. La asistente también vive en WhatsApp (v1.5)
- Un número propio de WhatsApp Business (API oficial Cloud de Meta) donde la persona habla con la misma asistente: le manda fotos de fórmulas, audios ("¿dónde reclamo?") y pantallazos.
- Funciona para quien no quiere instalar nada, como los adultos mayores. Responde con audio de voz femenina y subtítulo en texto.
- Necesita: verificación de empresa en Meta, plantillas aprobadas para recordatorios y consentimiento de datos de salud (Ley 1581).

### 3. Leer avisos, con permiso (v2, solo Android, por validar)
- Con el permiso "acceso a notificaciones" que la persona activa, la app puede leer el **aviso** que llega cuando la EPS responde, por ejemplo "Tu autorización 88231 fue aprobada". Así actualiza sola, sin abrir WhatsApp.
- No envía nada ni lee el chat completo. Hay que validarlo con las políticas de Google Play antes de lanzarlo.

### Extra: llamar por la persona (v3)
Un agente de voz con IA que llama a la línea de la EPS con autorización firmada de la persona. Hay que estudiarlo legalmente: las EPS piden validar identidad.

## Qué cambia para la persona
| Antes | Con la asistente |
|---|---|
| Buscar el número, adivinar el menú, escribir la cédula, mandar fotos, esperar | Dice "pide la autorización", toca Enviar y reenvía la respuesta |
| Anotar a mano el número de autorización | La IA lo lee del pantallazo y crea el recordatorio |
| No saber a dónde ir después | Le dice a qué IPS o laboratorio ir y cómo pedir la cita |

## En el prototipo (v4)
- Herramienta `preparar_whatsapp`: arma el mensaje y muestra el botón "Abrir WhatsApp con el mensaje listo".
- La foto también acepta pantallazos de WhatsApp de la EPS y los clasifica: autorización, cita o medicamento pendiente.
- Sanitas no tiene WhatsApp oficial confirmado en la base. La asistente ofrece la app, la línea o la oficina.
