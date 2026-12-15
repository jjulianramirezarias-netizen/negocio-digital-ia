# Tomémonos un café — Seguridad, verificación y suscripción (borrador v1, Luca, 15-dic-2026)
Objetivo: que sea una plantilla segura desde el día 1. Nada se activa sin el sí de Julián.
Datos de costos y comisiones: aproximados, confirmar antes de contratar.

## 1. Verificación (3 niveles)
| Nivel | Qué pide | Qué desbloquea |
|---|---|---|
| 1. Básico (obligatorio) | Celular con código SMS/WhatsApp + correo + fecha de nacimiento (+18) | Ver el mapa |
| 2. Rostro (obligatorio para tomar café) | Selfie en vivo (prueba de vida: girar cabeza / parpadear) comparada con las fotos del perfil | Lanzar, decir "Voy", hacer match. Insignia ✔ azul |
| 3. Identidad (opcional) | Cédula + selfie | Insignia ✔ dorada; requisito para "Te invito un café" y "Café pendiente" |
Proveedor recomendado: **Truora** (colombiana, cédula CO + selfie, WhatsApp). Alternativas: Veriff, MetaMap, AWS Face Liveness. Las fotos de cédula NO se guardan en la app: solo el resultado (aprobado/rechazado).
- Re-verificación de rostro al azar o si cambia fotos.
- Un celular = una cuenta. Huella del dispositivo para que no vuelvan los expulsados.

## 2. Seguridad en el encuentro
- **Solo en cafés aliados o lugares públicos** del mapa; nunca direcciones de casa.
- Ubicación aproximada (~300 m) hasta el match; ubicación exacta del café, nunca la de la persona.
- **Contacto de confianza**: se le comparte automático con quién, dónde y a qué hora.
- **Botón de ayuda** en el café: avisa al contacto con ubicación y muestra el 123.
- "¿Todo bien?" a los 30 min del encuentro; si no responde, avisa al contacto.
- Check-in con GPS + código QR del café aliado.
- Chat: sin enviar fotos ni números en v1, filtro de palabras (acoso, sexual, dinero), se borra 24 h después del café.
- Tarjetas con frases fijas (sin texto libre en v1) para evitar uso indebido.

## 3. Moderación y reportes
- Reportar/bloquear en 1 toque, desde el perfil, el chat o después del café.
- Revisión automática de fotos (desnudos, menores, armas) antes de publicarse.
- 3 plantones o 2 reportes graves → pausa de la cuenta y revisión humana.
- Reporte de agresión → bloqueo inmediato + datos guardados para autoridades si lo piden.
- Normas de la comunidad claras al registrarse (aceptar para entrar).

## 4. Protección de datos (Colombia)
- Ley 1581 de 2012: política de tratamiento de datos, autorización expresa (casillas, no premarcadas), derecho a borrar la cuenta y todos sus datos en la app.
- Registro de la base de datos ante la SIC (RNBD) si aplica al tamaño de la empresa.
- Datos sensibles (biometría): consentimiento aparte y explícito.
- Técnico: Supabase con RLS en todas las tablas, cifrado en tránsito y en reposo, claves solo en el servidor, mínimo de datos, borrado automático de chats y ubicaciones.

## 5. Suscripción
- **Precios y comisiones: ver TARIFAS.md.** Plan base 9.900 COP/mes web, 11.900 en tiendas, primera semana gratis. Abre el chat de cualquier match (si uno paga, el chat se abre para ambos) + cafés ilimitados, ver quién dijo "Voy", más radio, programar.
- **Cobro**: dentro de la app es obligatorio usar Google Play y App Store (comisión ~15% en suscripciones). En la web: **Wompi** o **Mercado Pago** (Nequi, PSE, tarjeta, Daviplata), comisión menor.
- Herramienta para manejar suscripciones de las dos tiendas: **RevenueCat** (gratis hasta cierto volumen).
- Reglas al cliente (Ley 1480 del consumidor): precio con IVA visible, aviso antes de renovar, cancelar en 2 toques, sin cobros ocultos.
- **Café pendiente**: la app no guarda dinero. El café aliado vende el bono y lo entrega; la app solo lo muestra. Así no somos intermediarios de pagos.

## 6. Qué necesita Julián (más adelante, no ahora)
Empresa o RUT para cobrar · cuentas de Google Play (25 USD) y Apple (99 USD/año) · cuenta en Truora y Wompi · política de privacidad y términos revisados por un abogado.

## Decisiones de Julián
1. ¿Verificación de rostro obligatoria y cédula opcional, como está arriba?
2. ¿Proveedor Truora?
3. ¿Arrancamos el prototipo clicable con estas pantallas de seguridad incluidas?
