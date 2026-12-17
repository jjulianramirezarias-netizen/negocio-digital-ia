# Qué falta para que sea el mejor asistente médico personal de Colombia
Fecha: 2026-12-17. Base: lo construido hasta v5 + comparación con Medisafe, MyTherapy, CareClinic y Ada.

## Conclusión
Ya tenemos lo que nadie tiene en Colombia: **voz + fotos que la IA organiza + a dónde ir por EPS y ciudad + WhatsApp de la EPS**. Para ser el mejor faltan 4 cosas grandes, en este orden:
1. **Que nunca falle con los medicamentos**: alarmas, confirmar la toma, interacciones, renovar la fórmula a tiempo y saber si la entregaron.
2. **Cuidadores**: la mamá o el papá mayor no maneja la app; la maneja el hijo o la hija.
3. **Defender a la persona ante la EPS**: plazos, PQRS, reembolsos y tutela, armados por la IA.
4. **Confianza**: privacidad de datos de salud, seguridad clínica y datos siempre al día.

## 1. Lo que ya tenemos (v5)
| Área | Estado |
|---|---|
| Voz femenina, subtítulos, burbuja con cruz | Hecho (prototipo) |
| Perfil de 12 pestañas, todo entra por foto y la IA clasifica | Hecho |
| A dónde ir por examen y medicamento (3 EPS, 19 ciudades) | Sura fuerte; Sanitas y Nueva EPS parcial |
| Copiloto de WhatsApp + lectura de pantallazos | Hecho |
| Medicamentos escasos (INVIMA) | Datos listos, falta usarlos en la app |

## 2. Lo que falta, por prioridad
### A. Imprescindible para lanzar (v1)
| # | Qué | Por qué | Cómo |
|---|---|---|---|
| 1 | **Alarmas de medicamentos que suenan** aunque la app esté cerrada, y botón "Ya me la tomé" por voz | Es lo que más se usa en Medisafe y MyTherapy | Notificaciones locales; la burbuja pregunta "¿ya te tomaste el losartán?" |
| 2 | **Conteo de pastillas y renovación** | Que no se acabe el medicamento | Aviso 5 días antes; prepara el mensaje de renovación (Sura es mensual por WhatsApp) |
| 3 | **Alerta de interacciones y alergias** | Seguridad | Base de interacciones (CUM INVIMA + fuente clínica con licencia); la IA solo avisa: "consúltalo con tu médico" |
| 4 | **Aviso de medicamento escaso** al leer la fórmula | Evita filas en vano | Cruce con `desabastecimiento.json` (INVIMA, mensual) |
| 5 | **Vencimiento de autorizaciones y fórmulas** | Se vencen y toca empezar de nuevo | Fechas leídas de la foto + alertas a 10 y 3 días |
| 6 | **Modo sin internet** | Zonas con mala señal | Perfil, carpetas y alarmas locales; la IA espera a tener señal |
| 7 | **Privacidad y consentimiento** (Ley 1581, datos sensibles) | Obligatorio y da confianza | Consentimiento claro, datos cifrados en el celular, borrar todo, sin vender datos, política de tratamiento registrada ante la SIC |
| 8 | **Seguridad clínica** | La IA no puede dar diagnósticos | Reglas fijas + detector de síntomas de alarma ➜ 123; registro de lo que dijo la IA; revisión por un médico asesor |
| 9 | **Datos completos de Nueva EPS y Sanitas** | Son la mitad de los usuarios | Bajar sus PDF desde un navegador normal y procesarlos; acuerdos de datos con las EPS |
| 10 | **Facilidad para adultos mayores** | Es el público principal | Letra grande, alto contraste, todo por voz, sin palabras técnicas, tutorial hablado de 1 minuto |

### B. Lo que lo vuelve el mejor (v1.5)
| # | Qué | Detalle |
|---|---|---|
| 11 | **Modo cuidador / familia** | Un hijo maneja el perfil de su mamá y recibe aviso si no se tomó la pastilla; varios perfiles en una cuenta |
| 12 | **Asistente en WhatsApp** (número propio) | Para quien no instala apps: fotos, audios y recordatorios por WhatsApp |
| 13 | **Defensor del paciente** | Cuenta los plazos legales y arma la PQRS, el derecho de petición, la solicitud de reembolso y, si hace falta, el borrador de tutela con los documentos ya guardados |
| 14 | **Preparar la cita médica** | Antes de la cita le hace preguntas, arma el resumen de síntomas, medicamentos y exámenes, y se lo muestra o envía al médico. Después, la persona graba o dicta lo que dijo el médico y la IA lo explica en palabras simples |
| 15 | **Mapa y cómo llegar** | Abrir la dirección en Google Maps o Waze, horarios y "¿está abierto ahora?" |
| 16 | **Reportes de la comunidad** | "¿Te entregaron completo?" ➜ mapa en vivo de qué hay en cada farmacia (la ventaja que nadie tiene) |
| 17 | **Signos y mediciones** | Presión, azúcar, peso, por voz o por foto del tensiómetro o glucómetro, con gráfica para el médico (como CareClinic) |
| 18 | **Exámenes explicados** | Lee el resultado y lo explica en palabras simples, marca lo que está fuera de rango y sugiere llevarlo al médico |

### C. Futuro (v2-v3)
| # | Qué |
|---|---|
| 19 | Conexión con la **Historia Clínica Electrónica Interoperable** de MinSalud (Ley 2015 de 2020) para traer la historia sin fotos |
| 20 | Acuerdos con las EPS y los gestores de farmacia (APIs de citas, autorizaciones y entregas) |
| 21 | Agente de voz que **llama a la EPS** por la persona, con autorización |
| 22 | Relojes y celulares: Apple Health, Google Health Connect |
| 23 | Telemedicina con aliados; segunda opinión |
| 24 | Más EPS: Salud Total, Compensar, Famisanar, Coosalud, Mutual Ser; medicina prepagada y pólizas |

## 3. Tecnología y equipo que hacen falta
- **App:** Flutter (Android primero, porque es el 80% de Colombia), base local cifrada y backend en Supabase.
- **IA:** Claude para entender, conversar y leer documentos, con reglas de seguridad y pruebas con 200 documentos reales anonimizados.
- **Voz:** Azure es-CO-SalomeNeural (femenina colombiana) y voz a texto en el celular.
- **Datos:** un proceso mensual que actualiza farmacias, rutas, REPS e INVIMA, con fecha y nivel de confianza.
- **Equipo mínimo:** 1 desarrollador Flutter, 1 de backend/datos, 1 médico asesor (validación clínica), 1 abogado de datos y salud (Ley 1581, habilitación), y pruebas con 20 adultos mayores y cuidadores.

## 4. Riesgos y cómo cubrirlos
| Riesgo | Cobertura |
|---|---|
| La IA da un consejo médico equivocado | No diagnostica; alarma ➜ 123; médico asesor; registro de lo que dijo |
| Fuga de datos de salud | Cifrado, datos en el celular, nube opcional, pruebas de seguridad |
| Direcciones viejas y la persona va en vano | Fecha y confianza visibles, reportes de usuarios, actualización mensual |
| Bloqueo de WhatsApp | Nunca automatizar la cuenta personal: solo el copiloto (la persona toca Enviar) |
| Clasificarse como dispositivo médico (INVIMA) | Mantener la app como asistente administrativo y de organización; asesoría legal antes de agregar funciones clínicas |

## 5. Siguiente paso recomendado
Construir la **v1 en Flutter** con: voz y burbuja, foto ➜ IA ➜ pestaña, alarmas de medicamentos con confirmación por voz, a dónde ir (3 EPS), copiloto de WhatsApp, modo cuidador básico y privacidad. Probarla 2 semanas con 20 personas reales antes de lanzar.

Fuentes de comparación: Medisafe (App Store), GoodRx (apps de recordatorio), Android Ayuda (mejores apps de medicación), pchardwarepro (apps con IA), La Nación (apps de salud con IA).
