# Clara en los portales de la EPS: pedir citas y autorizaciones
Fecha: 2026-12-17.

## La respuesta corta
Clara puede hacer el trámite **dentro de la app, en el portal real de la EPS, con la persona presente**: la persona inicia sesión, Clara llena todo, adjunta la orden y la persona solo confirma. **No guardamos contraseñas en nuestros servidores** ni entramos a escondidas: es lo más seguro y lo que menos problemas legales trae.

## Los 4 caminos (de mejor a peor)
| Camino | Cómo funciona | Pros | Contras | Cuándo |
|---|---|---|---|---|
| **1. Copiloto en el portal** (recomendado v1) | La app abre el portal oficial (Oficina Virtual de Nueva EPS, app web de Sanitas, epssura.com) dentro de un navegador propio. La persona pone su usuario, clave y el código que le llega por SMS. Clara navega, llena los formularios con los datos del perfil, adjunta la foto de la orden y se detiene en **"Enviar"** para que la persona confirme por voz o con un toque. Luego lee la respuesta (número de autorización, cita) y la guarda. | La persona sigue siendo quien actúa, en su propia cuenta. No guardamos claves. Funciona hoy, sin permiso de la EPS. | Los portales cambian y hay que mantener el "mapa" de cada uno. Los captcha los resuelve la persona. | v1 |
| **2. Acuerdo con la EPS (API oficial)** | La EPS nos da una conexión oficial para consultar y pedir citas y autorizaciones. La persona autoriza una sola vez (como "Iniciar sesión con…"). | Es lo más estable, rápido y legal. Totalmente automático. | Hay que negociarlo y tarda. Hoy ninguna de las 3 publica una API abierta. | v2 (alianza) |
| **3. Gestión con autorización firmada** | La persona firma una autorización (tercero autorizado) y un equipo humano de la empresa, apoyado por Clara, hace el trámite por WhatsApp, línea o en la oficina. | Sirve para casos difíciles y para quien no maneja nada. | Cuesta personal. Puede ser servicio pago. | v1.5 (premium) |
| **4. Robot que entra solo con la clave guardada** | Guardamos la clave y un robot entra al portal sin la persona. | Totalmente automático. | **No recomendado**: es riesgo de seguridad (datos de salud), puede violar las condiciones de la EPS, hay responsabilidad legal (Ley 1581) y el código por SMS lo impide de todos modos. | No |

## Cómo se ve el camino 1 (copiloto)
1. **Persona:** "Clara, pídeme la autorización de la resonancia".
2. **Clara:** "Listo. Abro tu Oficina Virtual de Nueva EPS. Pon tu clave y el código que te llegó por mensaje". (La pantalla del portal aparece dentro de la app.)
3. Clara elige "Solicitar autorización", llena tipo y número de documento, el servicio, el código de la orden y el diagnóstico tal como vienen en la orden, y adjunta la foto.
4. **Clara:** "Ya está todo lleno. ¿Lo envío?" ➜ "Sí" ➜ enviado.
5. Clara lee la respuesta ("radicado 45821, respuesta en 5 días hábiles"), la guarda en Autorizaciones y crea los avisos: revisar el estado el día 3 y el día 5.
6. Cuando sale aprobada: "Ya tienes la autorización. ¿Te pido la cita en la IPS que dice?" ➜ mismo proceso en el portal de citas.

**Reglas del copiloto**
- La clave la escribe la persona. Si quiere, el celular la recuerda en su llavero seguro (Android Keystore o iOS Keychain); **nunca** sale del teléfono.
- Clara **nunca envía sin confirmación**.
- Todo queda registrado: qué llenó, qué se envió y qué respondió la EPS (sirve para reclamos y tutelas).
- Si el portal falla o cambió, Clara pasa al WhatsApp de la EPS (copiloto) o a la línea.

## Qué hay que construir
- **Navegador dentro de la app** (Flutter WebView) con un "guion" por portal: dónde está cada botón y cada campo. Hay un guion para Nueva EPS, otro para Sanitas y otro para Sura, y se actualizan desde el servidor sin publicar la app.
- **Clara leyendo la pantalla**: entiende el portal aunque cambie un poco el diseño, igual que una persona.
- **Bandeja de trámites**: cada trámite con su estado (enviado, en estudio, aprobado, negado), plazos legales y siguiente paso.
- **Plan B automático**: portal ➜ WhatsApp ➜ línea ➜ oficina ➜ PQRS.

## Legal (revisar con abogado antes de lanzar)
- **Consentimiento** de la persona para que Clara opere en su cuenta, con la persona presente (Ley 1581 de 2012, datos sensibles).
- **Condiciones de uso** de cada portal: el copiloto no comparte cuentas ni guarda claves en servidor, que es lo que suelen prohibir.
- **Autorización de tercero** (camino 3): formato firmado y copia de la cédula, como lo piden las EPS en sus oficinas.
- Buscar **alianzas** con las EPS (camino 2): Clara les baja llamadas y filas, y eso es un argumento de venta.

## En el prototipo v11 (hecho)
Pantalla **simulada** del portal. Se abre por voz ("pídeme la autorización de la radiografía en el portal") o con los botones de Órdenes y Autorizaciones. El recorrido: ingreso con usuario y clave (la escribe la persona) ➜ código por mensaje ➜ Clara llena 7 campos en vivo (documento, servicio, código CUPS, diagnóstico, orden adjunta y observaciones) ➜ "¿Lo envío?" ➜ radicado ➜ se guarda en Autorizaciones y crea avisos para revisar a los 3 y a los 5 días. No conecta con la EPS real.
