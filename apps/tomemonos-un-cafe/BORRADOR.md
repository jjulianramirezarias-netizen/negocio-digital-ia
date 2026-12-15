# Tomémonos un café — estudio y borrador (Luca Brasi, 15-dic-2026, v2)
Estado: BORRADOR. No se construye nada hasta que Julián apruebe.

## 1. Idea
App para conocer gente cerca y verse en persona a tomar un café. Abierta a todos: amistad, networking o cita. Gancho: "menos chat, más café".

## 2. Mercado (referentes)
| App | Qué hace bien | Qué le falta (nuestra oportunidad) |
|---|---|---|
| Tinder | Swipe rápido, mucha gente | Solo citas; mucho chat, pocos encuentros |
| Bumble (BFF) | Modos citas/amistad/negocios | Igual se queda en el chat |
| Hinge | Perfiles con preguntas, "hecha para borrarse" | Solo citas |
| Timeleft | Junta desconocidos en cenas reales | Grupos, día fijo, de pago |
| Meetup | Eventos presenciales | Grupal, no 1 a 1, nada espontáneo |
Hueco: encuentro 1 a 1 rápido, en un lugar público, para cualquier intención. En Latinoamérica la cultura del "tintico" juega a favor.

## 3. Cómo funciona (MVP v2: café ya, en tiempo real)
1. Registro: celular + selfie de verificación, solo +18 (una sola vez, en minutos).
2. Perfil: fotos, 3 gustos y la intención (Amistad / Networking / Cita / Lo que salga).
3. **Lanzar un café ahora**: estoy en o cerca de un café y publico una tarjeta que dura 30-60 min:
   - "¿Quién se toma un café conmigo?"
   - "Invito un café" (yo pago)
   - "¿Quién me acompaña por un café?" (vamos juntos a uno cerca)
4. La gente a 1-2 km ve la tarjeta en el mapa y toca **"Voy"**.
5. Quien lanzó elige a una persona = **match (gratis)**. Se abre un chat que dura hasta el encuentro (máx. 2 h) y se ve el tiempo de llegada.
6. Check-in en el café, se comparte la cita con un contacto de confianza, y después una calificación rápida.
7. También se puede programar un café para más tarde u otro día.
Interacción extra: mapa en vivo con los cafés "encendidos", reacciones rápidas ("Voy en 10", "Invito el pan"), insignias (madrugador, buen conversador) y racha de cafés.

## 4. Pantallas del borrador
Mapa en vivo (tarjetas de café) · Lanzar café (3 botones) · Quiénes dijeron "Voy" · Match + chat temporal · Perfil · Cafés aliados · Seguridad.

## 5. Seguridad (lo más importante)
Selfie verificada, solo lugares públicos aliados, ubicación aproximada, botón de pánico y contacto de confianza, reportar y bloquear en 1 toque, moderación de fotos. Ley 1581 de Colombia (datos personales): consentimiento y política de privacidad desde el día 1.

## 6. Cómo gana plata (match gratis, lo demás con membresía)
- **Gratis**: ver el mapa, decir "Voy", hacer match y chatear para ese café.
- **Membresía (~15.000 COP/mes o ~4 USD)**: lanzar cafés ilimitados (gratis: 1 al día), ver quién dijo "Voy" antes de elegir, más radio de búsqueda, programar cafés, filtros por intención y destacar tu tarjeta.
- **Cafés aliados**: pagan por aparecer con un ícono en el mapa y ofrecen promo a quien llega por la app.

## 7. Arranque
Una sola ciudad (Pereira) y 10 cafés aliados. Lanzamiento con eventos "Café a ciegas" para tener gente desde el día 1, porque sin gente cerca la app no sirve (el gran riesgo de estas apps).

## 8. Tecnología (gratis para empezar)
Flutter (Android + iPhone con un solo código), Supabase (cuentas, base de datos con ubicación, chat en tiempo real), Cloudflare (web y fotos). Costo inicial ≈ 0, más tiendas de apps: Google 25 USD una vez, Apple 99 USD/año.

## 9. Fases
1. Prototipo clicable de las pantallas (1-2 semanas).
2. MVP Android en Pereira (4-6 semanas).
3. iPhone, Premium y cafés pagos.

## Decisiones de Julián
1. ¿Apruebas la v2 (café en tiempo real, match gratis, membresía)?
2. ¿Hago el prototipo clicable de las pantallas?
3. ¿Ciudad piloto Pereira?
