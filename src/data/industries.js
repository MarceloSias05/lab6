export const INDUSTRIES = [
  {
    id: 'andamios',
    name: 'Andamios y obra civil',
    icon: '🏗️',
    keywords: ['andamios certificados', 'seguridad en altura', 'renta de equipo', 'obra civil', 'STPS'],
    audience: 'contratistas, ingenieros residentes, superintendentes de obra',
    angles: ['seguridad', 'certificaciones', 'tiempos de entrega', 'soporte técnico'],
  },
  {
    id: 'inmobiliaria',
    name: 'Inmobiliaria',
    icon: '🏠',
    keywords: ['casa en venta', 'crédito Infonavit', 'inversión patrimonial', 'plusvalía', 'visita guiada'],
    audience: 'compradores primerizos, inversionistas, parejas jóvenes',
    angles: ['plusvalía', 'ubicación', 'financiamiento', 'estilo de vida'],
  },
  {
    id: 'construccion',
    name: 'Construcción',
    icon: '🧱',
    keywords: ['cimentación', 'remodelación', 'presupuesto', 'plazos de entrega', 'materiales'],
    audience: 'desarrolladores, dueños de terreno, arquitectos',
    angles: ['calidad de obra', 'precio justo', 'experiencia', 'portafolio'],
  },
  {
    id: 'ferreteria',
    name: 'Ferretería',
    icon: '🔧',
    keywords: ['ofertas', 'herramienta profesional', 'cemento', 'pintura', 'envío a obra'],
    audience: 'maestros, contratistas, hogareños DIY',
    angles: ['promociones', 'inventario amplio', 'asesoría', 'cercanía'],
  },
  {
    id: 'taller',
    name: 'Taller mecánico',
    icon: '🔩',
    keywords: ['servicio mayor', 'afinación', 'diagnóstico computarizado', 'flotillas', 'garantía'],
    audience: 'dueños de auto, encargados de flotilla, transportistas',
    angles: ['confianza', 'rapidez', 'precio claro', 'garantía'],
  },
  {
    id: 'refaccionaria',
    name: 'Refaccionaria',
    icon: '⚙️',
    keywords: ['refacciones originales', 'envío mismo día', 'multimarca', 'mayoreo', 'OEM'],
    audience: 'talleres, mecánicos independientes, distribuidores',
    angles: ['inventario', 'precio mayoreo', 'envío rápido', 'autenticidad'],
  },
  {
    id: 'restaurante',
    name: 'Restaurante / Cocina',
    icon: '🍽️',
    keywords: ['menú del día', 'reservaciones', 'eventos privados', 'delivery', 'happy hour'],
    audience: 'comensales locales, oficinistas, familias',
    angles: ['sabor', 'ambiente', 'promociones', 'experiencia'],
  },
  {
    id: 'consultoria',
    name: 'Consultoría B2B',
    icon: '💼',
    keywords: ['ROI', 'transformación digital', 'caso de éxito', 'auditoría', 'KPIs'],
    audience: 'directores, gerentes, dueños de PyMES',
    angles: ['resultados', 'metodología', 'experiencia', 'autoridad'],
  },
];

export const PLATFORMS = [
  { id: 'instagram', name: 'Instagram', icon: '📷', maxLength: 2200, tips: 'visual primero, hashtags al final, primer línea engancha' },
  { id: 'facebook', name: 'Facebook', icon: '📘', maxLength: 5000, tips: 'tono cercano, CTA claro, funciona texto largo si aporta valor' },
  { id: 'linkedin', name: 'LinkedIn', icon: '💼', maxLength: 3000, tips: 'profesional, storytelling, hooks fuertes, sin hashtags excesivos' },
  { id: 'tiktok', name: 'TikTok', icon: '🎵', maxLength: 300, tips: 'descripción corta y punzante, hashtags tendencia, idea de video' },
  { id: 'x', name: 'X (Twitter)', icon: '🐦', maxLength: 280, tips: 'directo, hook al inicio, hilo si necesita más' },
];

export const TONES = [
  { id: 'formal', name: 'Formal', desc: 'Profesional, directo, autoritativo' },
  { id: 'casual', name: 'Casual', desc: 'Cercano, conversacional, amigable' },
  { id: 'provocador', name: 'Provocador', desc: 'Audaz, contrarian, llama la atención' },
  { id: 'educativo', name: 'Educativo', desc: 'Tips, datos, enseña algo de valor' },
];

export const OBJECTIVES = [
  { id: 'awareness', name: 'Dar a conocer', desc: 'Aumentar visibilidad de la marca' },
  { id: 'leads', name: 'Generar leads', desc: 'Captar prospectos' },
  { id: 'engagement', name: 'Engagement', desc: 'Likes, comentarios, shares' },
  { id: 'venta', name: 'Venta directa', desc: 'CTA claro hacia compra' },
];
