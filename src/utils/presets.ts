import type { Preset } from '../types';

export const PRESETS: Preset[] = [
  // --- 1. USO GENERAL, PANTALLAS Y FOTOGRAFÍA (TEMA PRINCIPAL) ---
  {
    id: 'fhd-1080p',
    name: 'Full HD (1080p)',
    category: 'general',
    width: 1920,
    height: 1080,
    description: 'Estándar universal para pantallas, fondos y presentaciones.',
    badge: '16:9',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: '4k-uhd',
    name: 'Ultra HD 4K',
    category: 'general',
    width: 3840,
    height: 2160,
    description: 'Máxima resolución para pantallas 4K y fotografía.',
    badge: '4K',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'qhd-2k',
    name: 'QHD 2K (1440p)',
    category: 'general',
    width: 2560,
    height: 1440,
    description: 'Resolución habitual en monitores de trabajo y portátiles modernos.',
    badge: '16:9',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'hd-720p',
    name: 'HD Estándar (720p)',
    category: 'general',
    width: 1280,
    height: 720,
    description: 'Formato ligero optimizado para correo y web rápida.',
    badge: 'Ligero',
    format: 'image/webp',
    recommendedFit: 'cover'
  },
  {
    id: 'photo-3-2',
    name: 'Fotografía Clásica (3:2)',
    category: 'general',
    width: 1800,
    height: 1200,
    description: 'Proporción de sensor de cámara réflex y revelado 10x15.',
    badge: '3:2 Foto',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'photo-4-3',
    name: 'Formato Estándar (4:3)',
    category: 'general',
    width: 1600,
    height: 1200,
    description: 'Proporción habitual de cámaras de smartphone y tablets.',
    badge: '4:3',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'square-general',
    name: 'Cuadrado Universal (1:1)',
    category: 'general',
    width: 1080,
    height: 1080,
    description: 'Formato cuadrado para catálogos, productos o avatares.',
    badge: '1:1',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'avatar-profile',
    name: 'Avatar / Foto de Perfil',
    category: 'general',
    width: 500,
    height: 500,
    description: 'Dimensión óptima para avatares de usuario y logotipos circulares.',
    badge: 'Avatar',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'web-banner',
    name: 'Banner Panorámico Web',
    category: 'general',
    width: 1920,
    height: 600,
    description: 'Cabecera de página de inicio para sitios web y blogs.',
    badge: 'Banner',
    format: 'image/webp',
    recommendedFit: 'cover'
  },

  // --- 2. REDES SOCIALES Y CONTENIDO DIGITAL ---
  {
    id: 'instagram-post',
    name: 'Instagram - Post Cuadrado',
    category: 'redes',
    width: 1080,
    height: 1080,
    description: 'Publicación clásica de feed con máxima nitidez.',
    badge: 'Instagram',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'instagram-portrait',
    name: 'Instagram - Post Vertical (4:5)',
    category: 'redes',
    width: 1080,
    height: 1350,
    description: 'Ocupa el máximo espacio vertical en el feed de Instagram.',
    badge: '4:5 Feed',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'instagram-story',
    name: 'Story / Reel / TikTok (9:16)',
    category: 'redes',
    width: 1080,
    height: 1920,
    description: 'Pantalla completa vertical para Stories, Reels, TikTok y Shorts.',
    badge: '9:16',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'youtube-thumb',
    name: 'YouTube - Miniatura de Vídeo',
    category: 'redes',
    width: 1280,
    height: 720,
    description: 'Dimensión estándar de miniatura para YouTube.',
    badge: 'YouTube',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'twitter-header',
    name: 'X (Twitter) - Cabecera / Banner',
    category: 'redes',
    width: 1500,
    height: 500,
    description: 'Banner superior panorámico de perfil de usuario en X.',
    badge: 'Twitter/X',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'linkedin-banner',
    name: 'LinkedIn - Portada de Perfil',
    category: 'redes',
    width: 1584,
    height: 396,
    description: 'Cabecera profesional de perfil personal o empresa.',
    badge: 'LinkedIn',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },

  // --- 3. WEB, ICONOS Y FAVICONS ---
  {
    id: 'favicon-32',
    name: 'Favicon Web Estándar (32x32)',
    category: 'web',
    width: 32,
    height: 32,
    description: 'Icono para marcadores y pestañas de navegadores.',
    badge: 'Favicon',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'favicon-ico',
    name: 'Favicon Multi-Resolución (.ico)',
    category: 'web',
    width: 48,
    height: 48,
    description: 'Archivo .ico binario compatible con cualquier navegador antiguo y moderno.',
    badge: '.ICO',
    format: 'image/x-icon',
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
    name: 'Icono Web App / PWA (512x512)',
    category: 'web',
    width: 512,
    height: 512,
    description: 'Icono de alta resolución para Web Apps y tiendas de aplicaciones.',
    badge: 'PWA',
    format: 'image/png',
    recommendedFit: 'contain'
  },

  // --- 4. PACK ESPECIALIZADO: PORTALES INMOBILIARIOS (SECUNDARIO) ---
  {
    id: 'idealista-min',
    name: 'Idealista - Logo Mínimo (125x60)',
    category: 'inmobiliario',
    portal: 'idealista',
    width: 125,
    height: 60,
    description: 'Medida mínima requerida por Idealista Tools para listados y tarjetones.',
    badge: 'Idealista',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'idealista-retina',
    name: 'Idealista - Logo Retina 2x (250x120)',
    category: 'inmobiliario',
    portal: 'idealista',
    width: 250,
    height: 120,
    description: 'Proporción 2:1 nítida para pantallas móviles de alta densidad.',
    badge: 'Idealista 2x',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'idealista-ultra',
    name: 'Idealista - Logo Ultra 3x (375x180)',
    category: 'inmobiliario',
    portal: 'idealista',
    width: 375,
    height: 180,
    description: 'Máxima nitidez horizontal recomendada para fichas de agencia.',
    badge: 'Idealista 3x',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'fotocasa-listado',
    name: 'Fotocasa - Logo Parrilla (160x80)',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 160,
    height: 80,
    description: 'Logo horizontal para tarjetas de búsqueda y anuncios destacados.',
    badge: 'Fotocasa',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'fotocasa-ficha',
    name: 'Fotocasa - Logo Ficha (300x100)',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 300,
    height: 100,
    description: 'Logo corporativo para barra lateral y ficha de inmueble.',
    badge: 'Fotocasa',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'fotocasa-microsite',
    name: 'Fotocasa - Logo Microsite (400x150)',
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
    id: 'fotocasa-foto-inmueble',
    name: 'Portales - Foto Inmueble (1400x900)',
    category: 'inmobiliario',
    portal: 'fotocasa',
    width: 1400,
    height: 900,
    description: 'Resolución recomendada sRGB para fotografías de propiedades.',
    badge: 'Foto Portal',
    format: 'image/jpeg',
    recommendedFit: 'cover'
  },
  {
    id: 'habitaclia-logo',
    name: 'Habitaclia - Logo (200x100)',
    category: 'inmobiliario',
    portal: 'habitaclia',
    width: 200,
    height: 100,
    description: 'Medida recomendada para directorio de agencias de Habitaclia.',
    badge: 'Habitaclia',
    format: 'image/png',
    recommendedFit: 'contain'
  },
  {
    id: 'pisoscom-logo',
    name: 'Pisos.com - Logo (240x120)',
    category: 'inmobiliario',
    portal: 'pisos',
    width: 240,
    height: 120,
    description: 'Tamaño estándar para listados y perfil en Pisos.com.',
    badge: 'Pisos.com',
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
