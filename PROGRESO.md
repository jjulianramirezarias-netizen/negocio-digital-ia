# Progreso (leer antes de empezar; actualizar al terminar)

## Estado actual
- 2026-12-15: creado sistema de ahorro de tokens (CLAUDE.md, PROGRESO.md, agentes/, INSTRUCCIONES-CLAUDE-AI.md).

- Regla: Julián dicta; Claude detecta y escribe el código.
- 2026-12-17: presupuesto de tokens S/M/L para todos los agentes (agentes/PRESUPUESTO-TOKENS.md) + medidor herramientas/tokens.py + agente Kay (académico) en EQUIPO.md. Reprogramar = Julián dicta, Claude edita esos archivos.

## Siguiente
- App "Tomémonos un café" (apps/tomemonos-un-cafe/): BORRADOR v5, SEGURIDAD-Y-SUSCRIPCION, TARIFAS, MECANICA-UNICA (decisión tomada: taza + Chin-chin, foto visible, v1 con Mesa compartida). Prototipo HTML hecho: apps/tomemonos-un-cafe/prototipo/index.html (artifact https://claude.ai/artifact/GVwKcJCNzTGyATxEawtPqB). Prototipo v3: estilo de lujo, retratos con aro, álbum de 3-6 fotos. Siguiente: comentarios de Julián, luego Flutter + Supabase.
- 2026-12-17: App "Asistente médico" (nombre provisional) en apps/asistente-medico/: BORRADOR.md (burbuja con cruz, voz + subtítulos, fotos a carpetas locales, 6 agendas), EPS-COLOMBIA.md (top 3: Nueva EPS, Sanitas, Sura; pasos, canales, gestores 2026, pagos), datos/eps.json. Prototipo: prototipo/index.html (artifact https://claude.ai/artifact/QaqbmyaDCRwX99i2pEKN52). Siguiente: comentarios de Julián, nombre, luego Flutter.
- 2026-12-17: Base de puntos de medicamentos: apps/asistente-medico/datos/puntos-medicamentos.json (74 puntos, 19 ciudades, 3 EPS, líneas por ciudad) + MEDICAMENTOS-Y-PUNTOS.md (inventario por punto no es público; plan: tipo PBS/MIPRES, INVIMA, reportes de usuarios). Hueco: la red bloqueó las web de las EPS; creado entorno 'negocio-digital-ia' con esos sitios permitidos. Siguiente: abrir sesión en ese entorno y bajar PDF oficiales (Cartagena, Cúcuta, Nueva EPS regiones, oficinas).
- 2026-12-17 (v2): perfil con 12 pestañas, "Mi oficina principal" (IPS, oficina EPS, farmacia) y regla 'todo entra por foto, la IA clasifica' en BORRADOR.md. Nuevo datos/directorio-atencion.json (55 centros médicos/IPS/oficinas + líneas de citas + fuentes de profesionales: ReTHUS, REPS). Prototipo v2 publicado en el mismo artifact. Hueco: listas oficiales completas y REPS (datos.gov.co, prestadores.minsalud.gov.co) bloqueados aquí; usar entorno 'negocio-digital-ia' y agregarle esos 2 hosts.
- 2026-12-17 (v3): asistente por voz de verdad: micrófono (dictation), voz de mujer (tts / voz femenina del navegador), IA con herramientas que ejecutan (agendar, guardar, fijar oficina) y lectura real de fotos (sample con imágenes). Artifact v3 publicado. Voz para la app real: Azure es-CO-SalomeNeural. En paralelo: sesión hija en entorno 'Asistente médico (datos salud)' completando la base oficial.
- 2026-12-17 (datos): fuentes oficiales. Sura: Cartilla PBS ene-2026 → 164 farmacias + ~1.000 IPS + 62 urgencias; oficinas web. REPS → datos/reps-ciudades.csv (10.552 IPS, 19 ciudades). INVIMA nov-2026 → datos/desabastecimiento.json (21 alerta). Prototipo: 19 ciudades en el selector.
- Bloqueado: nuevaeps.com.co (Cloudflare) y epssanitas.com (WAF) dan 403 a descargas. Siguiente: Julián baja esos PDF en su navegador → datos/fuentes/ → parsear.
