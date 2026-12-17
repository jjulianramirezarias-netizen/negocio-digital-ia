# Presupuesto de tokens (lo cumplen TODOS los agentes y tareas)
Reprogramar: Julián dicta el cambio y Claude edita este archivo (y EQUIPO.md). No hay que tocar nada más.

## Topes por tipo de tarea (tokens nuevos de salida + contexto leído)
| Nivel | Ejemplos | Tope | Agentes | Archivos a leer |
|---|---|---|---|---|
| S (simple) | respuesta, cita APA, precio, texto corto | 20 mil | 0 (Claude solo) | 0-1 |
| M (media) | ensayo/taller, landing, plantilla Excel, guion | 80 mil | máx. 1 | 1-3, solo las partes |
| L (grande) | app/prototipo, informe largo, estrategia completa | 250 mil | máx. 1 a la vez | los necesarios |
Si una tarea va a pasar su tope: parar, avisar en 1 línea y proponer partirla.

## Reglas que bajan el gasto sin bajar calidad
1. Leer PROGRESO.md + la fila del agente; nada más hasta que haga falta.
2. Plantilla/skill primero: si existe una skill o un archivo hecho, reutilizar (no rehacer).
3. Un solo borrador bueno: el agente revisa su trabajo antes de entregar (evita rehacer = doble gasto).
4. Respuestas cortas; el trabajo va en archivo, no repetido en el chat.
5. Nada de búsquedas web salvo datos que cambian (precios, normas nuevas).
6. Subagentes solo si Julián lo pide; cada uno arranca de cero y cuesta el doble.

## Académico (Kay)
- Skill: kay-trabajos-academicos. Nivel M por defecto; L solo si es trabajo de grado.
- Estructura en 1 pasada: esquema → texto completo → APA. Sin versiones intermedias en el chat.
- Estilo de Julián: ver agentes/ESTILO-JULIAN.md (si existe) en vez de volver a pedirlo.

## Medir (el arranque fijo de cada sesión no cuenta)
`python3 herramientas/tokens.py` → gasto de cada sesión y alerta si pasa el tope (ver nivel con `--nivel S|M|L`).
