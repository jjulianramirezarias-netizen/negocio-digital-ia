# Tomémonos un café — estudio y borrador (Luca Brasi, 15-dic-2026)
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

## 3. Cómo funciona (MVP)
1. Registro: celular + selfie de verificación, solo +18.
2. Perfil: fotos, 3 gustos y la **intención** (Amistad / Networking / Cita / Lo que salga).
3. Radar: gente cerca por zona aproximada (nunca la ubicación exacta), filtrada por intención.
4. Invitar a un "¿Café?": se elige hora y un café aliado. Al otro le llega la invitación (no hay swipe infinito).
5. Si acepta: chat corto solo para coordinar y se cierra a las 48 h.
6. Ese día: check-in en el café y se comparte la cita con un contacto de confianza.
7. Después: calificación privada (¿asistió?, ¿fue respetuoso?). Si alguien deja plantados a otros seguido, baja en el radar.

## 4. Pantallas del borrador
Inicio (radar) · Perfil · Invitación "¿Café?" · Mis cafés (agenda) · Chat 48 h · Cafés aliados (mapa) · Seguridad (reportar, bloquear, contacto de confianza).

## 5. Seguridad (lo más importante)
Selfie verificada, solo lugares públicos aliados, ubicación aproximada, botón de pánico y contacto de confianza, reportar y bloquear en 1 toque, moderación de fotos. Ley 1581 de Colombia (datos personales): consentimiento y política de privacidad desde el día 1.

## 6. Cómo gana plata
- Gratis: 3 invitaciones por semana.
- Premium (~15.000 COP/mes): invitaciones ilimitadas, ver quién te invitó, filtros.
- Cafés aliados: pagan por aparecer y ofrecen 2x1 a quien llega por la app (también resuelve dónde verse).

## 7. Arranque
Una sola ciudad (Pereira) y 10 cafés aliados. Lanzamiento con eventos "Café a ciegas" para tener gente desde el día 1, porque sin gente cerca la app no sirve (el gran riesgo de estas apps).

## 8. Tecnología (gratis para empezar)
Flutter (Android + iPhone con un solo código), Supabase (cuentas, base de datos con ubicación, chat en tiempo real), Cloudflare (web y fotos). Costo inicial ≈ 0, más tiendas de apps: Google 25 USD una vez, Apple 99 USD/año.

## 9. Fases
1. Prototipo clicable de las pantallas (1-2 semanas).
2. MVP Android en Pereira (4-6 semanas).
3. iPhone, Premium y cafés pagos.

## Decisiones de Julián
1. ¿Apruebas el enfoque (1 a 1, intención abierta, cafés aliados)?
2. ¿Empezamos por el prototipo clicable?
3. ¿Ciudad piloto Pereira?
