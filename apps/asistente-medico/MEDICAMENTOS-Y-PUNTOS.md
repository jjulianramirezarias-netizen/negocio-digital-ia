# Medicamentos y puntos de entrega por ciudad (corte 17-dic-2026)
Base de datos: `datos/puntos-medicamentos.json`. Tiene 74 puntos en 19 ciudades y municipios, de 3 EPS, además de las líneas por ciudad y los directorios oficiales.

## Verdad importante: el inventario por oficina NO es público
Ninguna EPS ni ningún gestor (Colsubsidio, Cafam, Cruz Verde, Disfarma, Éticos, Ramédicas) publica en abierto qué medicamento hay en cada punto. Lo que SÍ se sabe y la app usa:

| Qué se sabe | De dónde sale | Cómo lo usa la app |
|---|---|---|
| Qué TIPO de medicamento entrega cada punto (PBS, no PBS/MIPRES, control especial, alto costo) | Comunicados de cada EPS | Si la fórmula es MIPRES, manda solo a los puntos que la entregan (ej. Sanitas Bogotá: 5 de 29 sedes) |
| Medicamentos desabastecidos o en riesgo en el país | INVIMA: listado mensual (ene-oct 2026) + Medicamentos Vitales No Disponibles (17-nov-2026) | Al leer la fórmula avisa: "este medicamento está en riesgo de desabastecimiento, pide alternativa a tu médico" |
| Disponibilidad de control especial (psicotrópicos, estupefacientes) por farmacia | MinSalud / FNE, portal de receta digital | Consulta directa para esos medicamentos |
| Inventario en tiempo real de cadenas privadas | Farmatodo (web/app), Farmaccos, Ayudo.org (comparador) | Plan B cuando la EPS no entrega: dónde comprarlo y luego pedir el **reembolso** |
| Pendientes por entregar | Consulta de pendientes de algunos gestores (ej. Discolmets) | El asistente revisa el pendiente con el número de fórmula |
| **Lo que de verdad hay en cada punto** | **Los mismos usuarios** | Después de cada reclamo la app pregunta "¿te lo entregaron completo?". Con eso arma un mapa vivo: "en Colsubsidio Calle 26 entregaron losartán hoy 8 de 10 veces" |

El último punto es la ventaja que nadie tiene: es información de la comunidad, sin nombres y sin datos personales.

## Mapa de gestores por ciudad (lo encontrado)
| Ciudad | Nueva EPS | Sanitas | Sura |
|---|---|---|---|
| Bogotá | Colsubsidio volvió el 10-feb; desde mayo también Cafam, Disfarma y Offimedicas | Colsubsidio, 29 sedes desde 1-nov (no PBS solo en 5; 3 abren 24 h) | Servicio farmacéutico Sura (Chapinero, Fontibón, Calle 31) |
| Medellín | Tododrogas/Medic (asignación), Colsubsidio (Poblado, Estadio, San Esteban) | Ramédicas, 4 puntos desde oct | Colsubsidio / Coopsana (5 direcciones) |
| Cali | Colsubsidio (Capitolio, Medicips Roosevelt) | Cafam, 6 puntos (Versalles: Av 4N # 23-31) | Cruz Verde, 7 puntos con dirección |
| Barranquilla | Propharmacy (subsidiado Atlántico) | Éticos, 3 direcciones (6 puntos con Soledad y Puerto Colombia) | Farmacia Sura Cra 49C # 80-176 |
| Cartagena | sin dato público | sin dato público | Medicarte Cra 69 # 31-139 |
| Bucaramanga | sin dato público | Disfarma: Gold Green (contributivo), Calle 34 # 32-50 (subsidiado) | Calle 45 # 27A-73; SF Cabecera |
| Santa Marta | — | Éticos: Quinta Avenida y Santa Catalina, con horario | — |
| Ibagué | Drogas La Rebaja | Disfarma Arkacentro | — |
| Neiva | — | Ramédicas: PAF Centro y PAF Altico | — |
| Pereira / Manizales | — | Disfarma (las fuentes no coinciden en la dirección) | Farmacias habituales |
| Popayán | — | — | Cruz Verde Antonio Nariño, Farmapopayán |
| Villavicencio | — | Cafam (dato de 2024) | — |
| Cúcuta | sin dato | sin dato | sin dato |

Cada punto de la base dice su **confianza**:
- **alta**: comunicado con dirección y horario.
- **media**: dirección dada por un medio.
- **baja**: dato viejo, de un tercero o sin dirección.

## Huecos y cómo cerrarlos
1. **Este entorno no pudo abrir las páginas de las EPS** (la red lo bloquea). Ya quedó creado un entorno con esas páginas permitidas: `negocio-digital-ia`. En la próxima sesión, eligiéndolo, se descargan los PDF oficiales:
   - Sanitas: Red-Farmacias-PBS.
   - Sura: cartilla PBS ene-2026 y ABC de entrega.
   - Nueva EPS: paso a paso de gestores.
   - INVIMA: listados de desabastecimiento.
   Con eso se completan las direcciones que faltan (Cartagena, Cúcuta, Nueva EPS fuera de Bogotá y Cali).
2. **Oficinas de atención (no farmacias):** Sura tiene una página de oficinas (epssura.com/oficinas). Sanitas y Nueva EPS tienen su "Red de atención". Se cargan en el mismo paso.
3. **Actualización:** los gestores cambian cada pocos meses (Sanitas cambió en 212 municipios en oct-2026). La base se revisa cada mes y la app muestra la fecha del dato.

## Fuentes principales
- Sanitas: Consultorsalud (mapa de gestores y Caribe, sep-2026), Cambio, Canal 1, Agencia PI, El Espectador (Bogotá, nov-2026), Alerta (Cali, Medellín, Barranquilla), Seguimiento y Radio Magdalena (Santa Marta), comunicado de sismo de EPS Sanitas (19-ago-2026), página oficial de gestores farmacéuticos.
- Nueva EPS: nuevaeps.com.co/paso_a_paso_colsubsidio, La FM (feb-2026), El Tiempo, El País, El Heraldo (Propharmacy), Semana y El Espectador (Drogas La Rebaja).
- Sura: Cruz Verde (plan de continuidad por ciudad), epssura.com (contingencia sismo, medicamentos, oficinas), Cartilla PBS EPS Sura ene-2026, ABC de entrega de medicamentos.
- Medicamentos: INVIMA (desabastecimientos, vitales no disponibles), MinSalud (listado 2026), Farmatodo, Farmaccos, Ayudo.org.

## Directorio de centros médicos, oficinas y profesionales (v2)
- `datos/directorio-atencion.json`: 55 sedes (centros médicos Sanitas, IPS SURA, IPS primarias y oficinas de Nueva EPS) en Bogotá, Medellín, Cali, Barranquilla, Soledad, Bucaramanga, Cartagena y Cúcuta, más líneas de citas de Sanitas por ciudad.
- **Profesionales:** ninguna EPS publica su lista de médicos. Fuentes: REPS (todas las IPS y profesionales independientes habilitados), ReTHUS (verificar a un médico) y el directorio PAC de Nueva EPS. La app arma "Mis médicos" sola, con cada foto de orden o fórmula.
- **Siguiente para completarlo:** descargar el REPS completo (datos.gov.co / prestadores.minsalud.gov.co), filtrarlo por las ciudades principales y cruzarlo con la red de cada EPS. Esos dos sitios hay que agregarlos al entorno `negocio-digital-ia`.
