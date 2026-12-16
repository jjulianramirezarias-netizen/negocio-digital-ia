# Tomémonos un café — Tarifas y comisiones (borrador v1, Luca, 15-dic-2026)
Comisiones verificadas en la web el 15-dic-2026; confirmar en cada plataforma antes de abrir cuentas.

## 1. Comisiones de los medios de pago
| Medio | Comisión | Fuente |
|---|---|---|
| Google Play (suscripciones) | 15% (10% servicio + 5% cobro desde 2026) | support.google.com/googleplay/android-developer/answer/112622 |
| Apple App Store (pequeña empresa, menos de 1M USD) | 15% | developer.apple.com/app-store/small-business-program |
| Wompi tarjeta en línea | 2,65% + 700 COP + IVA | bancolombia.com (plan general Wompi) |
| Wompi QR / Nequi | ~1% a 1,99% + IVA | enter.co, sep-2026; Nequi Negocios |
| PSE (Wompi) | No hay tarifa oficial clara | confirmar en wompi.co |
| Mercado Pago Colombia | No publicada en la web para CO | confirmar en la cuenta |
IVA: 19% sobre servicios digitales. Se calcula como incluido en el precio (lo pagamos nosotros a la DIAN, salvo que la tienda lo retenga; confirmar con contador).

## 2. Cuánto nos queda de verdad
| Precio al cliente (IVA incluido) | Canal | IVA 19% | Comisión | **Nos queda** |
|---|---|---|---|---|
| 9.900 | Google/Apple | 1.581 | 1.248 | **7.071** |
| 11.900 | Google/Apple | 1.900 | 1.500 | **8.500** |
| 9.900 | Web, tarjeta Wompi | 1.581 | 1.145 | **7.174** |
| 9.900 | Web, QR/Nequi (~1%) | 1.581 | ~118 | **~8.200** |
| 79.900/año | Web, tarjeta Wompi | 12.757 | 3.352 | **63.791 (5.316/mes)** |
Nota: con tickets pequeños, los 700 COP fijos de Wompi pesan; por eso el plan anual o QR/Nequi rinde más en la web.

## 3. Propuesta de precios (para cubrir comisiones y vender volumen)
| Plan | En la app (Google/Apple) | En la web (Nequi, PSE, tarjeta) |
|---|---|---|
| Mensual | **11.900** | **9.900** |
| Trimestral | 29.900 | 24.900 |
| Anual | 99.900 | 79.900 (dos meses gratis) |
- Primera semana gratis en todos.
- Así nos queda ~8.500 por mes en la app y ~7.200 a 8.200 en la web: lo mismo, sin importar el canal.
- Ojo, reglas de las tiendas: dentro de la app no se puede decir "más barato en la web" ni poner enlace (salvo donde la tienda lo permita). La web se promociona por fuera (Instagram, cafés aliados, QR en las mesas).
- Cafés aliados: plan "Café aliado" 49.900/mes por web (aparecer en el mapa + promos). Sin comisión de tiendas.

## 4. Costos que hay que restar (estimar con cotización)
Verificación de identidad (Truora o similar): cobra por verificación; pedir cotización. Mitigación: selfie solo una vez y cédula opcional.
Servidores: Supabase y Cloudflare gratis al inicio; ~25 USD/mes cuando crezca.
Tiendas: Google 25 USD una vez; Apple 99 USD/año.

## Decisiones de Julián
1. ¿Precios de la tabla 3 (11.900 en la app y 9.900 en la web)?
2. ¿Pido cotización a Truora para saber el costo por verificación?
3. ¿Abrimos cuenta Wompi (Nequi/QR) como medio principal en la web?

## 5. Costo de lanzar (estimado 16-dic-2026, confirmar con cotizaciones)
- Obligatorio: Google Play 25 USD una vez + Apple 99 USD/año ≈ 124 USD (~500 mil COP).
- Recomendado: dominio ~15 USD/año; abogado para términos y privacidad (Ley 1581) ~1-3 M COP; SAS opcional al empezar (RUT gratis).
- Mes a mes al inicio ≈ 0: Supabase, Cloudflare y OpenStreetMap gratis; Supabase Pro 25 USD/mes al crecer.
- Por uso: verificación de rostro (Truora, cotizar; suele ser < 1 USD por persona); código por WhatsApp/SMS ~centavos por envío; Google Places solo si OSM no alcanza.
- Desarrollo: lo hace Claude (sin costo extra). Para iPhone se compila en la nube (Codemagic, plan gratis) sin comprar Mac.
