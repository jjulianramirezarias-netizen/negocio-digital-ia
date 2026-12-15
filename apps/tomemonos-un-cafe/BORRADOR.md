# Tomémonos un café — estudio y borrador (Luca Brasi, 15-dic-2026, v5)
Estado: LISTO PARA CONSTRUIR (prototipo). No se publica ni se cobra sin el sí de Julián.
Cambios v3: mercado con datos y fuentes, riesgos y cómo se mitigan, modelo de datos, pantallas del MVP y plan de construcción por pasos.

## 1. Idea
Conocer gente a través de un café. Todo gira alrededor de la taza: invitar, aceptar, compartir mesa. Abierta a todos: amistad, networking o cita.

**La historia (marca)**
> Las mejores historias empezaron con un "¿nos tomamos un café?". Así se cerraron negocios, nacieron amistades y empezaron amores. Un café no compromete: dura lo que dura la taza. Si hay química, se pide otro. Si no, fue solo un café.
> **Tomémonos un café: la excusa perfecta para conocer a alguien.**

Frases para redes y la app: "Un café no se le niega a nadie" · "Menos chat, más café" · "Todo empieza con un tinto" · "¿Y si el café de hoy cambia tu vida?" · "Dura lo que dura la taza".

## 2. Mercado (datos actuales)
| App | Qué hace | Dato y fuente |
|---|---|---|
| Timeleft | Cenas entre desconocidos, día fijo, de pago | Dice 4M+ usuarios en 200+ ciudades (ficha App Store, marketing propio). Ingreso estimado 10-20 mil USD/mes e instalaciones en baja (AppGoblin, Adapty; estimaciones de terceros) |
| Bumble BFF | Amistad; se relanzó en sep-2025 enfocada en grupos | Bumble reportó que BFF **no había generado ingresos** a 30-sep-2025 (informe Q3 2025, MarketScreener/TechCrunch) |
| Happn | Citas por cruces en la calle | Probó en 2016 "See You There": decir que estás libre en las próximas horas (Global Dating Insights). No encontré dato de si funcionó o de si lo quitaron |
| Tinder | Citas, swipe | Colombia: Plus ~14.500, Gold ~22.500, Platinum ~40.500 COP/mes (La República; sin fecha exacta, y Tinder ajusta el precio según la cuenta) |
| Meetup | Eventos en grupo | Grupal, nada espontáneo (sin dato nuevo) |
Lectura: la amistad sola cuesta monetizarla (BFF no factura) y "verse ya" es una función que ya se ha probado sin que nadie la domine. Hueco: 1 a 1, ya mismo, en un café aliado. Precio: 15.000 COP/mes queda al nivel de Tinder Plus, así que está bien. No encontré cifras de mercado "meet now" en Colombia.

## 3. Cómo funciona (café ya, en tiempo real)
1. Registro: celular (OTP) + selfie de verificación, solo +18.
2. Perfil: fotos, 3 gustos, intención (Amistad / Networking / Cita / Lo que salga).
3. **Lanzar un café** (dura 30-60 min) en un café aliado o cerca de uno:
   - ☕ **¿Nos tomamos un café?** (abierto, cada uno paga lo suyo)
   - 🎁 **Te invito un café** (yo pago)
   - 🙋 **Invítame un café** (busco quien invite)
   - 🪑 **Tengo una silla libre** (ya estoy en el café, siéntate conmigo)
   - 💬 **Café y charla de...** (tema: emprender, viajes, fútbol, idiomas)
   - ⏳ **Café pendiente** (dejo un café pagado en el café aliado para la próxima persona que haga match: el "caffè sospeso" italiano)
4. Quien esté a 1-2 km ve la tarjeta en el mapa y toca **"Voy"**.
5. Quien lanzó elige a una persona = **match gratis** (funciona en todas las tarjetas: quien invita o quien acepta). Para **abrir el chat** y cuadrar, al menos uno de los dos debe tener membresía; si uno paga, el chat se abre para ambos. Chat temporal (máx. 2 h) con tiempo de llegada.
6. Check-in en el café (GPS + código del café), se comparte con un contacto de confianza, y luego calificación rápida.
7. Opción de programar un café para más tarde.
Extras: mapa en vivo con tazas humeando donde hay cafés abiertos, reacciones rápidas ("Voy en 10", "Pido otro"), insignias por tipo de café (Tinto, Capuchino, Espresso doble) y "taza llena" al sumar 10 cafés.

## 4. Riesgos y cómo se mitigan
| Riesgo | Mitigación |
|---|---|
| Arranque sin usuarios (mapa vacío) | Una sola ciudad y horas pico ("Hora del tinto" 7-9 a.m. y 3-5 p.m.); cafés aliados lanzan tarjetas de la casa; eventos "Café a ciegas"; lista de espera por barrio. El mapa nunca se ve vacío: muestra los cafés aliados y los próximos cafés programados |
| Seguridad | Selfie verificada, solo cafés aliados o lugares públicos, ubicación aproximada (~300 m) hasta el match, contacto de confianza, botón de pánico, reportar y bloquear en 1 toque, +18 |
| Uso como app de citas sexuales / prostitución | Solo lugares públicos (no casas ni moteles), moderación de fotos y de texto (palabras clave), la tarjeta no admite texto libre en v1, se suspende al primer reporte confirmado; reglas claras en los términos (Google Play/App Store lo exigen) |
| No-shows (no llega) | Tiempo de llegada visible, botón "Ya voy / No alcanzo" con cancelación sin castigo hasta 10 min antes, puntaje de cumplimiento visible, 2 plantones = 7 días sin poder decir "Voy" |
| Datos personales | Ley 1581: consentimiento, política de privacidad, borrar la cuenta y la ubicación; no se guarda ubicación exacta histórica |

## 5. Modelo de datos mínimo (Supabase + PostGIS, RLS en todo)
- `profiles`: id (= auth), nombre, fecha_nac, fotos[], gustos[], intencion, verificado, puntaje_cumplimiento, es_premium.
- `cafes_aliados`: id, nombre, ubicacion (geography), direccion, promo, activo.
- `tarjetas`: id, autor_id, tipo (nos_tomamos/te_invito/invitame/silla_libre/charla/pendiente), tema, cafe_id, ubicacion_aprox, expira_en, estado (abierta/match/cerrada).
- `voy`: id, tarjeta_id, usuario_id, eta_min, creado_en.
- `matches`: id, tarjeta_id, usuario_a, usuario_b, estado (en_camino/encontrados/cancelado/plantado), checkin_a, checkin_b.
- `mensajes`: id, match_id, autor_id, texto, creado_en (se borran 24 h después del café).
- `calificaciones`: id, match_id, de_id, para_id, estrellas, llego (sí/no).
- `reportes` y `bloqueos`: id, de_id, contra_id, motivo, estado.
- `contactos_confianza`: id, usuario_id, nombre, telefono.
Realtime en `tarjetas`, `voy` y `mensajes`; búsqueda por radio con `ST_DWithin`.

## 6. Pantallas del MVP
1. Bienvenida y registro: celular, código y +18.
2. Selfie de verificación: foto en vivo comparada con el perfil.
3. Crear perfil: fotos, 3 gustos, intención.
4. Mapa en vivo: tarjetas de café y cafés aliados cerca.
5. Lanzar café: 3 botones, café aliado y duración.
6. Detalle de tarjeta: perfil corto + botón "Voy".
7. Quiénes dijeron "Voy": lista para elegir (la vista previa es Premium).
8. Match y chat temporal: tiempo de llegada, reacciones rápidas, "No alcanzo".
9. Check-in y seguridad: llegué, compartir con contacto, pánico.
10. Calificación: estrellas + "¿llegó?".
11. Perfil y ajustes: editar, bloquear, borrar cuenta, privacidad.
12. Membresía: beneficios y pago (inactivo hasta que Julián lo apruebe).

## 7. Cómo gana plata (precio de entrada para vender volumen)
- **Gratis**: mapa, lanzar e invitar cafés, decir "Voy" y hacer match.
- **Membresía única: 9.900 COP/mes** (~2,5 USD): abre el chat de cualquier match + todo lo demás (cafés ilimitados, ver quién dijo "Voy", más radio, programar). Primera semana gratis.
- Por qué 9.900: más barato que Tinder Plus (~14.500 COP), precio de impulso ("menos que dos tintos"), y con que pague uno de los dos ya se abre el chat, así se vende más.
- Opción si se quiere subir después: 14.900 COP/mes cuando haya usuarios.
- **Cafés aliados**: pagan por aparecer en el mapa y ofrecen promo a quien llega por la app.

## 8. Tecnología
Flutter (Riverpod, go_router), Supabase (Auth, Postgres + PostGIS, Realtime, Storage, RLS), Cloudflare para la web. Costo inicial ≈ 0; tiendas: Google 25 USD una vez, Apple 99 USD/año.

## 9. Plan de construcción por pasos
1. **Prototipo clicable HTML** (1 archivo, datos falsos) de las 12 pantallas; se prueba con 5-10 personas en Pereira. (≈1 semana)
2. **Supabase**: tablas, RLS, PostGIS, datos de prueba con 10 cafés de Pereira.
3. **Flutter base**: registro OTP, perfil, mapa con tarjetas en tiempo real.
4. **Núcleo**: lanzar café, "Voy", match, chat temporal, check-in.
5. **Seguridad**: selfie, reportar/bloquear, contacto de confianza, pánico, moderación.
6. **Piloto Android** cerrado en Pereira con cafés aliados (4-6 semanas en total desde el paso 2).
7. Después: iPhone, membresía con pago y panel para cafés.
Métricas del piloto: % de tarjetas con match, % de matches que se encuentran, plantones, regreso a 7 días.

## Decisiones de Julián
1. ¿Arranco el prototipo clicable HTML (paso 1)?
2. ¿Ciudad piloto Pereira y horas pico "Hora del tinto"?
3. ¿Tarjetas sin texto libre en v1 (más seguro, menos uso indebido)?

## Mapa (decisión 15-dic, v6)
- El mapa muestra **cafés y cafeterías reales de cualquier ciudad**. Fuente: OpenStreetMap (lugares "cafe", gratis) y, si hace falta más detalle, Google Places (de pago por uso).
- Cada persona aparece como un **retrato con aro** (oro, champaña, cobre o plata) junto al café donde sirvió su taza; el aro se vacía a medida que la taza se enfría.
- **Álbum**: foto de perfil + mínimo 2 más (hasta 6), revisadas antes de publicarse.
- **Estilo**: de lujo, en negro espresso, marfil y oro champaña (Playfair Display + Manrope). Nada infantil.
