# Resizer Atelier &middot; Redimensionador y Conversor Universal de Imágenes

Aplicación profesional de alto rendimiento diseñada para **redimensionar cualquier fotografía o imagen para uso normal**, convertir entre formatos gráficos modernos y optimizar el peso de los archivos sin pérdida perceptible de calidad. Incluye además un módulo complementario con las medidas y normativas oficiales para portales inmobiliarios (**idealista** y **fotocasa**).

---

## 🚀 Inicio Rápido

Para iniciar la aplicación en tu entorno local:

```bash
npm run dev
```

Abre tu navegador en `http://localhost:5173`.

Para compilar la versión optimizada de producción:

```bash
npm run build
npm run preview
```

---

## 🌟 Funcionalidades Principales (Uso General & Fotografía)

1. **Redimensionado Universal de Cualquier Imagen:**
   * **Dimensiones exactas en píxeles** con bloqueo de proporción inteligente.
   * **Escalado porcentual rápido:** 25%, 50%, 75%, 100%, 150%.
   * **Selectores de ratio estándar:** 16:9 (panorámico), 4:3 (cámaras estándar), 1:1 (cuadrado feed/catálogo), 3:2 (réflex) y 9:16 (vertical para móviles y Stories).
   * **Modos de encuadre:** *Ajustar al lienzo*, *Rellenar y Recortar* o *Estirar*.

2. **Conversor Universal de Formatos:**
   * **JPEG / JPG:** Estándar universal con control de compresión.
   * **PNG:** Preservación de transparencia y calidad nítida sin compresión con pérdidas.
   * **WebP:** Formato web ultraligero (reduce hasta un 35% el peso frente a JPEG con idéntica fidelidad).
   * **AVIF:** Formato de última generación con compresión avanzada.
   * **ICO:** Generación nativa de archivos binarios `.ico` para favicons web.
   * **BMP & SVG:** Soporte para mapas de bits clásicos y contenedores SVG vectoriales.

3. **Herramientas de Transformación & Fotografía:**
   * **Rotación libre en 90º/180º/270º** con ajuste automático de dimensiones.
   * **Efecto espejo horizontal y vertical.**
   * **Lupa de inspección visual (1x, 2x, 4x, 8x)** para comprobar nitidez en pantalla antes de guardar.
   * **Límite de peso en KB:** Reduce la compresión automáticamente hasta cumplir con un peso máximo exigido (ej. máximo 200 KB).

4. **Procesamiento Individual o por Lotes (Batch):**
   * Arrastra decenas de fotos a la vez y conviértelas o rediménsionalas todas simultáneamente, descargando el lote en un único archivo comprimido `.zip`.

5. **100% Local y Privado:**
   * Todo el procesamiento gráfico se ejecuta en el navegador del usuario aprovechando la GPU y el motor Canvas HTML5. Ninguna fotografía o gráfico se envía a servidores externos.

---

## 🏢 Módulo Especializado Complementario (Portales Inmobiliarios)

Para profesionales del sector inmobiliario, la aplicación incluye una sección dedicada:
* **Idealista Tools:** Medida mínima de tarjetón (`125 × 60 px`), Retina 2x (`250 × 120 px`), Ultra-HD 3x (`375 × 180 px`) y banner de oficina (`1200 × 300 px`).
* **Fotocasa Pro:** Parrilla de resultados (`160 × 80 px`), ficha de propiedad (`300 × 100 px`), microsite de agencia (`400 × 150 px`) y foto de inmueble (`1400 × 900 px`).
* **Otros portales:** Habitaclia (`200 × 100 px`) y Pisos.com (`240 × 120 px`).
* **Simulador de Portales:** Maqueta visual en directo para comprobar el impacto del logo en la tarjeta de Idealista y Fotocasa.
* **Pack Inmobiliario 1-Clic (.zip):** Genera en un solo clic las 10 medidas indispensables organizadas por carpetas con una guía de subida en texto.
