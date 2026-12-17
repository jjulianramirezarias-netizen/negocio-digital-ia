# Reglas de trabajo (ahorro de tokens)

## Respuestas
- Español. Corto, claro, completo a la primera. Sin saludos, sin repetir la pregunta, sin resúmenes de lo que ya se dijo.
- Primero el resultado; explicación solo si se pide.
- Listas cortas mejor que párrafos. Nada de opciones que no se van a usar: recomendar una.

## Tareas
- Julián habla o dicta, no escribe código. Detectar solo cuándo hace falta código, comandos o archivos y hacerlo sin pedírselo; nunca pedirle que escriba o pegue código.
- Una tarea y un agente a la vez. No lanzar subagentes salvo que se pida.
- No re-analizar: leer `PROGRESO.md` primero y seguir desde ahí.
- Leer solo los archivos necesarios (partes, no archivos enteros). Reutilizar lo ya hecho.
- Preguntar solo si de verdad hay bloqueo; si hay un default razonable, usarlo y decirlo en una línea.
- No verificar dos veces lo que ya funcionó.
- Navegador: siempre Chrome (pruebas, prototipos y apps web). Nunca Safari.
- Cumplir `agentes/PRESUPUESTO-TOKENS.md` (topes S/M/L). Medir: `python3 herramientas/tokens.py`.

## Continuidad entre sesiones (Code, Claude normal, Duet/Cowork)
- Todo trabajo se guarda en este repo (commit + push). Nada importante queda solo en el chat.
- Al terminar cada tarea, actualizar `PROGRESO.md` (máx. 5 líneas por tarea): qué se hizo, dónde está, qué sigue.
- Agentes: `agentes/EQUIPO.md` (una fila por agente). Leerlo solo si la tarea es de un agente.

@PROGRESO.md
