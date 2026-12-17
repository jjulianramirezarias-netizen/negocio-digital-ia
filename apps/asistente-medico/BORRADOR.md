# Asistente médico (nombre provisional: "Asistente") — BORRADOR v1
Fecha: 2026-12-17. Dictado por Julián; escrito por Claude.

## Idea en una línea
Una burbuja flotante (estilo asistente de voz) con una cruz de enfermería en el centro. La persona le HABLA, le toma FOTOS a sus papeles médicos y el asistente organiza todo: citas, autorizaciones, medicamentos y pagos, para su EPS.

## Problema
En Colombia el paciente salta entre la web de la EPS, WhatsApp, call center, IPS, gestor farmacéutico y la farmacia. Pierde órdenes, se le vencen autorizaciones (y fórmulas), no sabe dónde reclamar el medicamento ni cuánto pagará.

## Cómo funciona (flujo principal)
1. Toca la burbuja ➜ habla ("me dieron una orden para ortopedia").
2. El asistente pide: "Tómale una foto a la orden". Cámara directa (foto, NO escáner).
3. La IA lee la foto (OCR + modelo): tipo de documento, fechas, médico, servicio, código CUPS / medicamento, dosis, vigencia.
4. Guarda la foto en una carpeta DENTRO del celular y crea los recordatorios solos.
5. Le dice el siguiente paso según su EPS: "Esta orden necesita autorización. En Nueva EPS se pide por… ¿Te ayudo?".

## Carpetas en el dispositivo (automáticas)
`Asistente/<Persona>/` → `Autorizaciones/`, `Citas/`, `Medicamentos/` (fórmulas), `Ordenes/`, `Resultados/`, `Pagos/` (recibos de cuota moderadora y copago), `Incapacidades/`.
Nombre de archivo: `2026-12-17_Orden_Ortopedia.jpg`. Se guarda local y cifrado; respaldo en la nube solo si la persona lo activa.

## Agendas (las 6 del dictado)
| Agenda | Qué guarda | Alertas |
|---|---|---|
| Personal | perfil, EPS, régimen, IPS asignada, familia a cargo | cumpleaños de fórmulas, chequeos anuales |
| Citas médicas | fecha, hora, sede, especialidad, qué llevar | 1 día y 2 h antes; "lleva la autorización" |
| Medicamentos | nombre, dosis, horario, cuántos quedan | toma diaria; "renueva la fórmula" 5 días antes de acabarse; dónde reclamar |
| Autorizaciones | número, servicio, IPS, fecha de vencimiento, estado | 10 y 3 días antes de vencer |
| Pagos | cuota moderadora, copago, medicina prepagada / plan complementario | antes de cada cita; total del año vs. tope |
| Trámites / reclamos | PQRS, tutelas, reembolsos, incapacidades | plazos de respuesta (15 días hábiles PQRS) |

## La IA (cómo la armamos)
- Voz a texto y texto a voz en el celular (rápido y privado). Siempre con **subtítulos** activables (botón CC) y tamaño de letra grande.
- Lectura de fotos: OCR del teléfono (ML Kit) + modelo de lenguaje (Claude) para entender la orden y llenar la agenda.
- Conocimiento de EPS: base `datos/eps.json` (canales, pasos, gestores farmacéuticos). Se actualiza sin publicar app nueva.
- Reglas fijas: NO diagnostica, NO receta, NO cambia dosis. Ante síntomas de alarma ➜ "llama al 123 / ve a urgencias".
- Habla como persona ("¿Te ayudo a pedir la cita?"), frases cortas, pensada para adultos mayores.

## Personas que prefieren hablar con alguien
- Modo voz por defecto (la burbuja es el centro de la app).
- Botón "Hablar con una persona": muestra y marca la línea oficial de su EPS y abre el WhatsApp oficial.
- Fase 2: asesores humanos propios (suscripción) para casos difíciles.

## Privacidad (Ley 1581 de 2012, datos sensibles de salud)
Consentimiento explícito al inicio, datos en el dispositivo por defecto, cifrado, borrar todo con un botón, sin vender datos.

## Plan por fases
- v1: burbuja + voz + subtítulos, foto ➜ carpeta, 6 agendas, alertas, 3 EPS (Nueva EPS, Sanitas, Sura).
- v2: Salud Total, Compensar, Famisanar, Coosalud; lectura automática de fórmulas; familia (cuidar a papá/mamá).
- v3: asesor humano, integración con portales de EPS si abren APIs, reclamos y reembolsos guiados.

## Tecnología propuesta
Flutter (Android/iOS) + almacenamiento local cifrado (SQLite/Isar) + Supabase opcional para respaldo + API de Claude para entender documentos.

## Siguiente
Comentarios de Julián al prototipo ➜ nombre ➜ pantallas finales ➜ Flutter.
