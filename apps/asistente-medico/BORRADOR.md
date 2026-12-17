# Asistente médico (nombre provisional: "Asistente") — BORRADOR v2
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


## v2 (dictado 17-dic): perfil completo, oficina principal, todo entra por foto
### Perfil con pestañas (todo lo que pasa cuando uno va al médico)
| Pestaña | Qué guarda | Lo llena la IA desde la foto de… |
|---|---|---|
| Resumen | EPS, régimen, ciudad, IPS y oficina principal, alergias, enfermedades, contacto de emergencia | carné / certificado de afiliación |
| Servicios | todo lo que usa: medicina general, especialistas, terapias, odontología, promoción y prevención | cualquier documento |
| Citas | próximas y pasadas, sede, médico, qué llevar | papel o pantallazo de la cita |
| Historial clínico | consultas, diagnósticos, epicrisis, hospitalizaciones, cirugías | historia clínica, epicrisis, resumen de atención |
| Órdenes | órdenes de especialista, procedimientos, terapias (con código CUPS) | orden médica |
| Autorizaciones | número, servicio, IPS, vencimiento, estado | autorización o SMS |
| Medicamentos | dosis, horario, cuántos quedan, dónde reclamar (dirección exacta), pendientes | fórmula médica / MIPRES |
| Exámenes | laboratorios e imágenes: orden ➜ cita ➜ resultado | orden y resultado |
| Incapacidades | días, fechas, radicación | incapacidad |
| Vacunas | esquema y refuerzos | carné de vacunas |
| Pagos | cuotas moderadoras, copagos, recibos, reembolsos | recibos |
| Mis médicos | nombre, especialidad, sede, registro (verificado en ReTHUS) | se arma solo con cada documento |

### Mi oficina principal
En el Resumen, la persona elige (o el asistente le propone según la ciudad y la EPS) su **IPS primaria**, su **oficina de atención al afiliado** y su **farmacia** de siempre. Se usan por defecto en las respuestas: "tu farmacia es Colsubsidio Calle 26, Calle 27 # 25-45". Base: `datos/directorio-atencion.json` y `datos/puntos-medicamentos.json`.

### Cómo entra la información (regla de oro: todo por foto)
1. Cada pestaña tiene **Tomar foto**, y también está la cámara general de la burbuja.
2. Se pueden tomar varias hojas seguidas. El asistente las une en un solo documento.
3. La IA lee la foto y decide qué es: fórmula, orden, autorización, resultado, historia, incapacidad, recibo o carné.
4. La IA extrae los datos: fechas, médico, diagnóstico, medicamento y dosis, código, número de autorización y vencimiento.
5. La envía a su pestaña y a su carpeta del celular. Crea recordatorios y actualiza "Mis médicos".
6. Dice en voz alta lo que entendió: "Es una fórmula de losartán, 30 días. ¿Está bien?". Si la persona dice que no, la corrige y la IA aprende.
7. Todo queda en la **memoria** del asistente: después se le puede preguntar "¿cuándo fue mi último examen de azúcar?" o "¿qué me recetó el cardiólogo?".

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

## v3 (dictado 17-dic): una IA de asistencia médica a la que se le habla
- **Todo por voz:** la persona toca la burbuja y habla. La IA entiende y **ejecuta**: agenda la cita, guarda el medicamento y su horario, fija la oficina, abre la pestaña, cambia la EPS o la ciudad. No da instrucciones para que la persona lo haga.
- **Voz de mujer, natural:** cálida, de tú, frases cortas, en español de Colombia. Para la app real se recomienda **Azure Neural es-CO-SalomeNeural** (voz femenina colombiana). Alternativas: ElevenLabs, con una voz femenina latina clonada con permiso, o Google es-US Neural2-A. Ritmo 0,95 y pausas naturales.
- **Escucha:** voz a texto en el celular (es-CO) y modo manos libres. Si la persona prefiere, también puede escribir.
- **Conversación con memoria:** recuerda lo último que se habló y todo el perfil. Responde con los datos reales: "tu farmacia es Colsubsidio Calle 26".
- **Fotos:** la IA lee la imagen, dice en voz alta qué es y qué sigue, y pide confirmación antes de guardarla.
- **Límites fijos:** no diagnostica, no receta, no cambia dosis. Ante síntomas de alarma: 123 o urgencias.
- **Prototipo v3** (mismo artifact): micrófono real, voz de Claude (con la voz femenina del navegador si la de Claude no está), IA con herramientas que hacen los cambios en la app, y lectura real de fotos.
