# Medicamentos y puntos de entrega por ciudad (corte 17-dic-2026)
Base de datos: `datos/puntos-medicamentos.json`. Tiene 179 puntos (124 de confianza alta) de 3 EPS, además de las líneas por ciudad y los directorios oficiales.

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

## Actualización con fuentes oficiales (17-dic-2026)
| Ciudad | Farmacias N/S/SU | Oficinas N/S/SU | IPS N/S/SU | IPS en REPS |
|---|---|---|---|---|
| Bogotá | 9/7/21 | 0/0/3 | 10/8/161 | 2761 |
| Medellín | 3/4/30 | 2/0/1 | 0/1/229 | 1200 |
| Cali | 2/6/18 | 2/0/1 | 0/4/111 | 1056 |
| Barranquilla | 1/3/15 | 3/0/1 | 0/4/134 | 804 |
| Cartagena | 0/0/6 | 1/0/1 | 0/0/51 | 558 |
| Bucaramanga | 0/2/3 | 1/0/1 | 0/4/64 | 472 |
| Cúcuta | 0/0/0 | 1/0/0 | 0/0/3 | 315 |
| Pereira | 0/1/9 | 0/0/1 | 0/0/65 | 310 |
| Manizales | 0/1/5 | 0/0/1 | 0/0/51 | 221 |
| Ibagué | 1/1/0 | 0/0/0 | 0/0/8 | 358 |
| Neiva | 0/2/0 | 0/0/0 | 0/0/3 | 208 |
| Santa Marta | 0/2/2 | 0/0/1 | 0/0/25 | 367 |
| Villavicencio | 0/1/1 | 0/0/0 | 0/0/2 | 313 |
| Popayán | 0/0/5 | 0/0/0 | 0/0/18 | 237 |
| Pasto | 0/0/0 | 0/0/0 | 0/0/4 | 258 |
| Montería | 0/0/3 | 0/0/1 | 0/0/22 | 391 |
| Valledupar | 0/0/0 | 0/0/0 | 0/0/2 | 330 |
| Armenia | 0/0/5 | 0/0/1 | 0/0/59 | 200 |
| Tunja | 0/0/3 | 0/0/0 | 0/0/8 | 193 |

N = Nueva EPS, S = Sanitas, SU = Sura.

- **Sura:** red completa de la Cartilla PBS (edición ene-2026): 164 farmacias y más de 1.000 IPS, más 62 urgencias 24 h. Todo con confianza alta. Las oficinas salen de epssura.com/oficinas con confianza media, porque la página no trae fecha de corte.
- **REPS:** `datos/reps-ciudades.csv` tiene 10.552 sedes de IPS (corte 12-mar-2026), con nombre, NIT, sede, dirección, teléfono y municipio. La columna de servicios es la capacidad instalada (corte 2022) y viene en 4.942 sedes. No incluye profesionales independientes.
- **INVIMA:** `datos/desabastecimiento.json` trae el listado de nov-2026 (publicado el 30-nov): 21 medicamentos en alerta (desabastecidos o en riesgo) y 409 en monitorización.
- **ReTHUS:** se consulta uno a uno en web.sispro.gov.co (por nombre o cédula). La app solo abre esa consulta y no guarda listas de médicos.
- **Duplicados:** se agrupan por EPS, ciudad y dirección normalizada, y queda el dato más confiable y más nuevo.

### Bloqueos (17-dic-2026)
- nuevaeps.com.co: Cloudflare bloquea descargas automáticas (403). Faltan los PDF de oficinas y gestores.
- epssanitas.com: el firewall da 403. Falta Red-Farmacias-PBS.pdf.
- medicamentoscolsubsidio.com.co: no está permitido en la red de este entorno.
- prestadores.minsalud.gov.co y web.sispro.gov.co: no conectan. Se usó el REPS de datos.gov.co.
- cruzverde.com.co y cafam.com.co: son apps web sin listados descargables.
- **Siguiente:** bajar a mano esos PDF de Nueva EPS y Sanitas (desde el navegador de Julián), dejarlos en `datos/fuentes/` y parsearlos.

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

## Exámenes vs. medicamentos: a dónde voy (`datos/rutas.json`, 17-dic-2026)
Para cada EPS y ciudad, `rutas.json` cubre 14 tipos: medicamentos PBS, no PBS/MIPRES, control especial, alto costo; laboratorio; imágenes; otras ayudas; medicina general; especialistas; urgencias; odontología; terapias; vacunación y trámites. Cada lugar trae dirección, teléfono, fuente, fecha y confianza, con los requisitos y canales de cita de cada EPS.
**Regla general cuando no hay dato:** la orden dice a qué IPS ir; si no lo dice, ve a tu IPS primaria o pregunta por los canales de tu EPS.
Se muestra el primer lugar de cada tipo; "—" significa que se aplica la regla general.

| Ciudad | EPS | Laboratorio | Imágenes | Medicamentos PBS | Urgencias |
|---|---|---|---|---|---|
| Bogotá | Nueva EPS | VITALEA 109 | IDIME SEDE LAGO CALLE 77 | Bienestar IPS Fontibón | — |
| Bogotá | Sanitas | VITALEA 109 | IDIME SEDE LAGO CALLE 77 | Colsubsidio Calle 26 | Centro Médico Kennedy |
| Bogotá | Sura | Ayudas Diagnósticas SURA | Ayudas Diagnósticas SURA | SF Chapinero SURA | Hospital Clínica San Rafael |
| Medellín | Nueva EPS | COLMEDICOS FURATENA | IMAGENES ICOR | Colsubsidio Poblado | — |
| Medellín | Sanitas | COLMEDICOS FURATENA | IMAGENES ICOR | Ramédicas Cra 80 | — |
| Medellín | Sura | Ayudas Diagnósticas SURA Los Almendros | Ayudas Diagnósticas SURA Los Almendros | Droguería Colsubsidio Gardel Plaza | IPS SURA Los Molinos |
| Cali | Nueva EPS | LABORATORIO CLINICO ESPECIALIZADO Sede Centro | A SANCHEZ RADIOLOGOS | Angiografía de Occidente IPS Capitolio | — |
| Cali | Sanitas | LABORATORIO CLINICO ESPECIALIZADO Sede Centro | A SANCHEZ RADIOLOGOS | Cafam Versalles | Centro Médico Calle 5E |
| Cali | Sura | Ayudas Diagnósticas SURA | Ayudas Diagnósticas SURA | Cruz Verde Flora 52 | IPS SURA Paso Ancho |
| Barranquilla | Nueva EPS | PASTEUR LABORATORIO CLINICO DE COLOMBIA | INVERSIONES IMÁGENES VITALES DE LA COSTA S.A | Propharmacy (subsidiado Atlántico) | — |
| Barranquilla | Sanitas | PASTEUR LABORATORIO CLINICO DE COLOMBIA | INVERSIONES IMÁGENES VITALES DE LA COSTA S.A | ETICOS Alto Prado | — |
| Barranquilla | Sura | Ayudas Diagnósticas SURA | Ayudas Diagnósticas SURA | Farmacia Sura | IPS SURA Altos del Prado |
| Cartagena | Nueva EPS | LABORATORIO CLINICO RONDA REAL | IMÁGENES Y RADIOLOGIA | — | — |
| Cartagena | Sanitas | LABORATORIO CLINICO RONDA REAL | IMÁGENES Y RADIOLOGIA | — | — |
| Cartagena | Sura | Ayudas Diagnósticas SURA | Ayudas Diagnósticas SURA | Medicarte | Clínica Madre Bernarda |
| Bucaramanga | Nueva EPS | LABORATORIO CLINICO DE ESPECIALIDADES BOLIVAR SA | IMÁGENES DIAGNOSTICAS SAS | — | — |
| Bucaramanga | Sanitas | LABORATORIO CLINICO DE ESPECIALIDADES BOLIVAR SA | IMÁGENES DIAGNOSTICAS SAS | Disfarma Mejoras Públicas (subsidiado) | — |
| Bucaramanga | Sura | Ayudas Diagnósticas SURA | Ayudas Diagnósticas SURA | Punto Sura | Clínica Chicamocha |
| Cúcuta | Nueva EPS | CENTRO DE IMAGENOLOGIA Y LABORATORIO CLINICO CEIMLAB SAS | ELASER RADIOLOGOS S.A.S. | — | — |
| Cúcuta | Sanitas | CENTRO DE IMAGENOLOGIA Y LABORATORIO CLINICO CEIMLAB SAS | ELASER RADIOLOGOS S.A.S. | — | — |
| Cúcuta | Sura | Instituto de Diagnóstico Médico Ayudas Diagnósticas SURA | Instituto de Diagnóstico Médico Ayudas Diagnósticas SURA | — | — |
| Pereira | Nueva EPS | LABORATORIO CLINICO MARCELA BETTIN | AGENCIA CLÍNICA LOS ROSALES PISO 1 | — | — |
| Pereira | Sanitas | LABORATORIO CLINICO MARCELA BETTIN | AGENCIA CLÍNICA LOS ROSALES PISO 1 | Disfarma Maraya | — |
| Pereira | Sura | Ayudas Diagnósticas Colsubsidio | Ayudas Diagnósticas Colsubsidio | Caja Colombiana de Subsidio Familiar | Clínica Comfamiliar |
| Manizales | Nueva EPS | LABORATORIO CLINICO DE CALDAS IPS LTDA | IMAGENES DIAGNOSTICAS PARQUE MEDICO SAS | — | — |
| Manizales | Sanitas | LABORATORIO CLINICO DE CALDAS IPS LTDA | IMAGENES DIAGNOSTICAS PARQUE MEDICO SAS | Disfarma Edificio Tacuara | — |
| Manizales | Sura | — | — | Caja Colombiana de Subsidio Familiar | Confamiliares Sede Clínica San Marcel |
| Ibagué | Nueva EPS | ANALICEMOS LABORATORIO CLÍNICO ESPECIALIZADO SAS | IDIME -IBAGUÉ. - (730010123401) | Drogas La Rebaja | — |
| Ibagué | Sanitas | ANALICEMOS LABORATORIO CLÍNICO ESPECIALIZADO SAS | IDIME -IBAGUÉ. - (730010123401) | Disfarma Arkacentro | — |
| Ibagué | Sura | — | Idime | — | — |
| Neiva | Nueva EPS | LABORATORIO CLINICO E INMUNOLOGICO E.U. | IMAGENES Y ESPECIALIDADES | — | — |
| Neiva | Sanitas | LABORATORIO CLINICO E INMUNOLOGICO E.U. | IMAGENES Y ESPECIALIDADES | PAF Centro | — |
| Neiva | Sura | — | — | — | — |
| Santa Marta | Nueva EPS | LABORATORIO CLINICO MARTINEZ | RADIOIMAGENES RADIOLOGOS ASOCIADOS LTDA. | — | — |
| Santa Marta | Sanitas | LABORATORIO CLINICO MARTINEZ | RADIOIMAGENES RADIOLOGOS ASOCIADOS LTDA. | ETICOS Quinta Avenida | — |
| Santa Marta | Sura | — | Radioimágenes Radiólogos Asociados Instituto de Diagnóstico Médico Idime | Caja Colombiana de Subsidio Familiar | IPS Avidanti |
| Villavicencio | Nueva EPS | LABORATORIO CLINICO CENTRO DE ESPECIALISTAS MULTISALUD | CENTRAL DE IMAGENES Y DIAGNOSTICOS M&M SAS | — | — |
| Villavicencio | Sanitas | LABORATORIO CLINICO CENTRO DE ESPECIALISTAS MULTISALUD | CENTRAL DE IMAGENES Y DIAGNOSTICOS M&M SAS | Droguerías Cafam | — |
| Villavicencio | Sura | — | — | Caja Colombiana de Subsidio Familiar | — |
| Popayán | Nueva EPS | Laboratorio clínico Siempree | CARDIOIMAGENES DEL CAUCA LTDA. | — | — |
| Popayán | Sanitas | Laboratorio clínico Siempree | CARDIOIMAGENES DEL CAUCA LTDA. | — | — |
| Popayán | Sura | Ayudas Diagnósticas SURA Centro de Estudios De | Ayudas Diagnósticas SURA Centro de Estudios De | Caja Colombiana de Subsidio Familiar | Clínica la Estancia |
| Pasto | Nueva EPS | LABORATORIO CLINICO GLICOL & CIA SAS TRAUMEDICAL | INSTITUTO RADIOLOGICO DEL SUR SAS LA RIVIERA | — | — |
| Pasto | Sanitas | LABORATORIO CLINICO GLICOL & CIA SAS TRAUMEDICAL | INSTITUTO RADIOLOGICO DEL SUR SAS LA RIVIERA | — | — |
| Pasto | Sura | — | — | — | — |
| Montería | Nueva EPS | HOSPITAL EL AMPARO- TOMA DE MUESTRA DE LABORATORIO CLÍNICO | radiologos asociados s.a.s | — | — |
| Montería | Sanitas | HOSPITAL EL AMPARO- TOMA DE MUESTRA DE LABORATORIO CLÍNICO | radiologos asociados s.a.s | — | — |
| Montería | Sura | Ayudas Diagnósticas SURA | Ayudas Diagnósticas SURA | Cruz Verde Place Mall Controlados | Clínica Zayma |
| Valledupar | Nueva EPS | LABORATORIOCLINICOCRISTIAM GRAM IPS S.A.S | AARON RADIOLOGOS INTERVENCIONISTAS SAS | — | — |
| Valledupar | Sanitas | LABORATORIOCLINICOCRISTIAM GRAM IPS S.A.S | AARON RADIOLOGOS INTERVENCIONISTAS SAS | — | — |
| Valledupar | Sura | — | — | — | — |
| Armenia | Nueva EPS | LABORATORIO CLINICO SISTEMATIZADO | NEUROIMAGENES S.A. | — | — |
| Armenia | Sanitas | LABORATORIO CLINICO SISTEMATIZADO | NEUROIMAGENES S.A. | — | — |
| Armenia | Sura | Ayudas Diagnósticas SURA | Ayudas Diagnósticas SURA | Caja Colombiana de Subsidio Familiar | Clínica Central del Quindío |
| Tunja | Nueva EPS | IPS LABORATORIO CLINICO S&L E. U | SOCIEDAD DE IMAGENES Y DIAGNOSTICO ESPECIALIZADO LTDA | — | — |
| Tunja | Sanitas | IPS LABORATORIO CLINICO S&L E. U | SOCIEDAD DE IMAGENES Y DIAGNOSTICO ESPECIALIZADO LTDA | — | — |
| Tunja | Sura | Carvajal Laboratorios | — | Caja Colombiana de Subsidio Familiar | IPS Inversiones Médicas de Los Andes |

- Sura: tiene lugar en 130 de 266 casillas (ciudad × tipo). Los datos salen de la cartilla ene-2026, que incluye red, 96 urgencias (vueltas a extraer el 17-dic con la dirección completa) y urgencias odontológicas nocturnas.
- Nueva EPS tiene lugar en 50 casillas y Sanitas en 67. Laboratorio e imágenes salen del REPS con confianza baja, porque no hay convenio confirmado; el resto queda con la regla general. Sus webs, y la de Cafam, bloquean las descargas automáticas (403 o verificación de navegador), y no se encontró una lista pública de 2026 de sus laboratorios o centros de imágenes.
- `referencia_reps` lista laboratorios y centros de imágenes habilitados por ciudad (REPS). No confirma convenio con la EPS, por eso tiene confianza baja.

