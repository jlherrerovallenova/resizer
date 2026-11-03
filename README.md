# Resizer Pro Inmobiliario & Web

Aplicación profesional de alto rendimiento diseñada específicamente para agencias inmobiliarias y empresas que necesitan redimensionar, optimizar y adaptar sus logotipos maestros e imágenes de propiedades para portales como **idealista** y **fotocasa**, así como convertir a cualquier formato web moderno.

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

## 📐 Medidas Oficiales Integradas

### 1. Idealista (idealista/tools)
* **Logo Mínimo Tarjetón:** `125 × 60 px` *(Requisito mínimo oficial de Idealista)*.
* **Logo HD / Retina (2x):** `250 × 120 px` *(Recomendado para pantallas móviles de alta densidad)*.
* **Logo Ultra-HD (3x):** `375 × 180 px` *(Máxima nitidez para la ficha de empresa)*.
* **Banner de Oficina:** `1200 × 300 px` *(Cabecera corporativa)*.

### 2. Fotocasa (Fotocasa Pro)
* **Logo Parrilla / Listado:** `160 × 80 px` *(Tarjetas de búsqueda y anuncios destacados)*.
* **Logo Ficha Inmueble:** `300 × 100 px` *(Barra lateral del inmueble)*.
* **Logo Microsite Pro:** `400 × 150 px` *(Espacio de marca en el portal de agencia)*.
* **Banner Microsite:** `1200 × 400 px` *(Cabecera panorámica de agencia)*.
* **Fotografía de Inmueble Estándar:** `1400 × 900 px` *(Ratio sRGB horizontal)*.

### 3. Otros Portales y Redes
* **Habitaclia:** `200 × 100 px`
* **Pisos.com:** `240 × 120 px`
* **YaEncontre:** `250 × 100 px`
* **Favicons Web:** `16 × 16`, `32 × 32`, Apple Touch Icon (`180 × 180`), PWA (`512 × 512`)
* **Redes Sociales:** Instagram Post (`1080 × 1080`), Instagram Stories (`1080 × 1920`), Facebook Inmobiliario (`1200 × 630`), LinkedIn Empresa (`300 × 300`).

---

## 🌟 Funcionalidades Principales & Novedades Exclusivas

1. **Algoritmo de Super-Sampling Progresivo (Anti-Blur):**
   * Al reducir un logotipo vectorial o maestro de 2000 px a solo `125 × 60 px`, los reescalados normales difuminan las letras pequeñas o los teléfonos.
   * Resizer Pro aplica un algoritmo de reducción por potencias de 2 en pasos encadenados junto a un filtro de nitidez adaptativo (*unsharp mask*), garantizando que las tipografías queden perfectamente legibles.

2. **Pack Inmobiliario 1-Clic (.ZIP):**
   * Con un solo clic sobre el logotipo, genera automáticamente una carpeta comprimida `.ZIP` con todos los formatos oficiales clasificados en subcarpetas (`01_Idealista`, `02_Fotocasa`, `03_Otros_Portales`, `04_Web_Favicons`) e incluye un archivo `LEEME_GUIA_PORTALES.txt` con instrucciones paso a paso para subirlos en cada CRM.

3. **Simulador de Portales en Tiempo Real:**
   * Previsualiza en directo cómo se verá el logotipo dentro de una tarjeta real de Idealista y de Fotocasa antes de descargarlo.

4. **Conversor Universal de Formatos:**
   * Soporta **PNG** (con canal alfa transparente), **JPEG** (con sustitución automática de fondo para que las transparencias no salgan negras), **WebP**, **AVIF**, **ICO** (binario favicon nativo), **BMP** y contenedor **SVG**.

5. **Modos de Encuadre y Margen de Seguridad:**
   * Modo **Contener (Contain)**: Preserva la proporción del logotipo centrándolo en el lienzo sin deformarlo ni recortarlo.
   * Margen de seguridad ajustable (0% a 30%) para que el isotipo respire y no quede pegado a los bordes.
   * Selector de fondo: Transparente, Blanco Inmaculado `#FFFFFF` o Color Corporativo con cuentagotas.

6. **Lupa de Inspección de Nitidez:**
   * Niveles de aumento 1x, 2x, 4x y 8x para verificar la legibilidad píxel a píxel.

7. **Procesamiento por Lotes (Batch):**
   * Arrastra múltiples logotipos o fotos de propiedades a la vez y descárgalos todos procesados en lote.

8. **100% Local y Confidencial:**
   * Todo el procesamiento gráfico se ejecuta en el navegador mediante la GPU y Canvas HTML5. Ningún archivo se envía a servidores externos.
