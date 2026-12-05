# AYNI · Alpaca Fit Demo

Prototipo estático para Vercel, sin dependencias de ejecución. Ejecutar `npm run dev` y abrir http://localhost:4173. Verificar el recomendador con `npm test`.

Incluye cuatro prendas conceptuales, imágenes generadas por IA, tablas ilustrativas por modelo, detalles y comparación de tallas. Las medidas del usuario permanecen solo en memoria de la pestaña.

## 3DLOOK

El botón de carga inserta el script oficial del widget con la clave **pública** facilitada por el panel de esta cuenta. No contiene credenciales privadas. La vigencia de la prueba y la aceptación del dominio dependen de 3DLOOK. Si el widget deja de cargar, sustituir `script.dataset.publicKey` en `public/app.js` por el valor actual de Widget settings → Widget code.

Sin API no hay recepción automática de medidas. El vendedor consulta el panel de 3DLOOK e ingresa el contorno de pecho en esta web. Nunca se simula haber recibido un escaneo. El modo «Usar ejemplo» se identifica expresamente.

La integración Enterprise futura requiere documentación, acceso y webhook firmado facilitados por 3DLOOK. No hay rutas de API ficticias ni escucha de mensajes internos no documentados.

## Recomendación de talla

`public/fit.js` busca la talla cuyo contorno de prenda se acerca más al pecho corporal más la holgura objetivo por modelo. Empates favorecen el mayor contorno y muestran una alternativa. Fuera del rango se indica asesoría. No calcula ajuste de hombros, manga, largo ni elasticidad.

Antes de vender, reemplazar catálogo, precios, composiciones y tablas por datos verificados, validar holguras y tolerancias con el fabricante y probar el ajuste físico. No ofrece garantía de ajuste ni checkout.
