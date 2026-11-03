import type { Preset } from '../types';

export const PRESETS: Preset[] = [
  // --- SECTOR INMOBILIARIO (DESTACADOS) ---
  {
    id: 'idealista-min',
    name: 'Idealista - Logo Mínimo',
    category: 'inmobiliario',
    portal: 'idealista',
    width: 125,
    height: 60,
    description: 'Medida mínima requerida por Idealista Tools para listados y tarjetones.',
    badge: 'Oficial Idealista',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'idealista-retina',
    name: 'Idealista - Logo HD / Retina (2x)',
    category: 'inmobiliario',
    portal: 'idealista',
    width: 250,
    height: 120,
    description: 'Proporción 2:1 nítida para pantallas móviles de alta densidad.',
    badge: 'Recomendado',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'idealista-ultra',
    name: 'Idealista - Logo Ultra-HD (3x)',
    category: 'inmobiliario',
    portal: 'idealista',
    width: 375,
    height: 180,
    description: 'Máxima nitidez horizontal recomendada para fichas de agencia.',
    badge: 'Alta Calidad',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'idealista-banner',
    name: 'Idealista - Banner Oficina',
    category: 'inmobiliario',
    portal: 'idealista',
    width: 1200,
    height: 300,
    description: 'Cabecera de marca para el perfil de oficina en Idealista.',
    badge: 'Banner',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'fotocasa-listado',
    name: 'Fotocasa - Logo Parrilla / Listado',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 160,
    height: 80,
    description: 'Logo horizontal estándar para tarjetas de inmuebles destacados.',
    badge: 'Oficial Fotocasa',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'fotocasa-ficha',
    name: 'Fotocasa - Logo Ficha Inmueble',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 300,
    height: 100,
    description: 'Logo corporativo para la barra lateral y ficha de propiedad.',
    badge: 'Destacado',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'fotocasa-microsite',
    name: 'Fotocasa - Logo Microsite Pro (400x150)',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 400,
    height: 150,
    description: 'Espacio corporativo de marca en Fotocasa Pro.',
    badge: 'Fotocasa Pro',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'fotocasa-banner',
    name: 'Fotocasa - Banner Cabecera Microsite',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 1200,
    height: 400,
    description: 'Banner superior panorámico para el minisite de la agencia.',
    badge: 'Banner',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'fotocasa-foto-inmueble',
    name: 'Fotocasa / Portales - Foto Inmueble',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 1400,
    height: 900,
    description: 'Resolución recomendada sRGB para fotografías de propiedades.',
    badge: 'Propiedades',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'habitaclia-logo',
    name: 'Habitaclia - Logo Corporativo',
    category: 'inmobiliario',
    portal: 'habitaclia',
    width: 200,
    height: 100,
    description: 'Medida recomendada para el directorio de agencias de Habitaclia.',
    badge: 'Habitaclia',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'pisoscom-logo',
    name: 'Pisos.com - Logo Agencia',
    category: 'inmobiliario',
    portal: 'pisos',
    width: 240,
    height: 120,
    description: 'Tamaño estándar para listados y perfil en Pisos.com.',
    badge: 'Pisos.com',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'yaencontre-logo',
    name: 'YaEncontre - Logo Agencia',
    category: 'inmobiliario',
    portal: 'general',
    width: 250,
    height: 100,
    description: 'Formato apaisado para la parrilla de agencias asociadas.',
    badge: 'YaEncontre',
    format: 'image/png',
    recommendedFit: 'contain'
  },

  // --- WEB Y MARCA ---
  {
    id: 'favicon-16',
    name: 'Favicon Web Pequeño (16x16)',
    category: 'web',
    width: 16,
    height: 16,
    description: 'Pestañas de navegadores de escritorio.',
    badge: 'Favicon',
    format: 'image/x-icon',
    recommendedFit: 'contain'
  },
  {
    id: 'favicon-32',
    name: 'Favicon Web Estándar (32x32)',
    category: 'web',
    width: 32,
    height: 32,
    description: 'Icono estándar para marcadores y barras de navegación.',
    badge: 'Favicon',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'apple-touch-icon',
    name: 'Apple Touch Icon (180x180)',
    category: 'web',
    width: 180,
    height: 180,
    description: 'Acceso directo en pantalla de inicio de iPhone / iPad.',
    badge: 'iOS',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'pwa-512',
    name: 'App Icon / PWA (512x512)',
    category: 'web',
    width: 512,
    height: 512,
    description: 'Icono cuadrado de alta resolución para Web Apps y Android.',
    badge: 'PWA',
    format: 'image/png',
    recommendedFit: 'contain'
  },

  // --- REDES SOCIALES ---
  {
    id: 'instagram-post',
    name: 'Instagram - Post Cuadrado',
    category: 'redes',
    width: 1080,
    height: 1080,
    description: 'Publicación clásica de inmueble o felicitación 1:1.',
    badge: 'Instagram',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'instagram-story',
    name: 'Instagram / WhatsApp Story',
    category: 'redes',
    width: 1080,
    height: 1920,
    description: 'Historias verticales 9:16 para promocionar pisos en venta.',
    badge: 'Stories',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'facebook-post',
    name: 'Facebook Inmobiliaria (1200x630)',
    category: 'redes',
    width: 1200,
    height: 630,
    description: 'Post horizontal con ratio óptimo para enlaces compartidos.',
    badge: 'Facebook',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'linkedin-logo',
    name: 'LinkedIn - Perfil de Empresa',
    category: 'redes',
    width: 300,
    height: 300,
    description: 'Logo cuadrado oficial de la página de empresa en LinkedIn.',
    badge: 'LinkedIn',
    format: 'image/png',
    recommendedFit: 'contain'
  }
];

export const REAL_ESTATE_PACK_PRESETS = [
  { presetId: 'idealista-min', label: 'Idealista Estándar (125x60)', filename: 'logo_idealista_125x60.png' },
  { presetId: 'idealista-retina', label: 'Idealista Retina (250x120)', filename: 'logo_idealista_retina_250x120.png' },
  { presetId: 'idealista-ultra', label: 'Idealista Ultra (375x180)', filename: 'logo_idealista_ultra_375x180.png' },
  { presetId: 'fotocasa-listado', label: 'Fotocasa Parrilla (160x80)', filename: 'logo_fotocasa_parrilla_160x80.png' },
  { presetId: 'fotocasa-ficha', label: 'Fotocasa Ficha (300x100)', filename: 'logo_fotocasa_ficha_300x100.png' },
  { presetId: 'fotocasa-microsite', label: 'Fotocasa Microsite Pro (400x150)', filename: 'logo_fotocasa_pro_400x150.png' },
  { presetId: 'habitaclia-logo', label: 'Habitaclia Logo (200x100)', filename: 'logo_habitaclia_200x100.png' },
  { presetId: 'pisoscom-logo', label: 'Pisos.com Logo (240x120)', filename: 'logo_pisoscom_240x120.png' },
  { presetId: 'favicon-32', label: 'Favicon Web (32x32)', filename: 'favicon_32x32.png' },
  { presetId: 'apple-touch-icon', label: 'Icono Web Móvil (180x180)', filename: 'apple_touch_icon_180x180.png' },
];
