import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CodeXml,
  CalendarDays,
  Check,
  ChevronRight,
  Copy,
  Download,
  Eye,
  FileImage,
  FileUp,
  FileText,
  Hash,
  Image as ImageIcon,
  Layers3,
  LayoutTemplate,
  Palette,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  SlidersHorizontal,
  SlidersVertical,
  Trash2,
  Type,
  Upload,
  Workflow,
  Wand2
} from 'lucide-react';
import './styles.css';

const DOCUMENT_STORAGE_KEY = 'pdfsf-document-state-v2';
const LIBRARY_STORAGE_KEY = 'pdfsf-library-state-v2';

const FONT_PAIRS = [
  { id: 'modern', label: 'Modern', heading: '"Inter", "Segoe UI", system-ui, sans-serif', body: '"Inter", "Segoe UI", system-ui, sans-serif' },
  { id: 'editorial', label: 'Editorial', heading: '"Fraunces", Georgia, serif', body: '"Source Serif 4", Georgia, serif' },
  { id: 'product', label: 'Product', heading: '"Manrope", "Segoe UI", system-ui, sans-serif', body: '"Inter", "Segoe UI", system-ui, sans-serif' },
  { id: 'mono', label: 'Mono', heading: '"Space Grotesk", "Segoe UI", system-ui, sans-serif', body: '"IBM Plex Sans", "Segoe UI", system-ui, sans-serif' }
];

const THEMES = [
  {
    id: 'aurora',
    label: 'Aurora',
    accent: '#8b5cf6',
    accent2: '#ec4899',
    paper: '#ffffff',
    canvas: '#0b1020',
    ui: '#11182c'
  },
  {
    id: 'graphite',
    label: 'Graphite',
    accent: '#22c55e',
    accent2: '#14b8a6',
    paper: '#f8fafc',
    canvas: '#0a0f14',
    ui: '#111827'
  },
  {
    id: 'copper',
    label: 'Copper',
    accent: '#fb7185',
    accent2: '#f59e0b',
    paper: '#fffaf6',
    canvas: '#120f10',
    ui: '#1c1415'
  },
  {
    id: 'ice',
    label: 'Ice',
    accent: '#38bdf8',
    accent2: '#a78bfa',
    paper: '#fbfdff',
    canvas: '#08111b',
    ui: '#0d1724'
  }
];

const PALETTES = [
  { id: 'aurora', label: 'Aurora', accent: '#8b5cf6' },
  { id: 'graphite', label: 'Graphite', accent: '#22c55e' },
  { id: 'copper', label: 'Copper', accent: '#fb7185' },
  { id: 'ice', label: 'Ice', accent: '#38bdf8' },
  { id: 'sunset', label: 'Sunset', accent: '#f97316' },
  { id: 'indigo', label: 'Indigo', accent: '#6366f1' }
];

const COVER_MODES = [
  {
    id: 'full',
    label: 'Full',
    description: 'Portada editorial inmersiva'
  },
  {
    id: 'split',
    label: 'Split',
    description: 'Hero con bloque lateral'
  },
  {
    id: 'compact',
    label: 'Compact',
    description: 'Encabezado eficiente'
  },
  {
    id: 'minimal',
    label: 'Minimal',
    description: 'Solo tipografía y jerarquía'
  }
];

const STRUCTURES = [
  {
    id: 'cloud-audit',
    label: 'Cloud audit',
    themeId: 'aurora',
    paletteId: 'aurora',
    coverMode: 'full',
    title: 'INFORME DE INFRAESTRUCTURA CLOUD',
    subtitle: 'Auditoría de seguridad y optimización de recursos',
    author: 'Jose Vega',
    company: 'Sistemas y plataformas',
    date: new Date().toLocaleDateString('es-ES'),
    sections: [
      {
        id: uid(),
        type: 'text',
        title: 'Resumen ejecutivo',
        content:
          'Este informe sintetiza el estado de la plataforma, el coste de operación y las oportunidades de mejora detectadas durante el último trimestre.',
        tone: 'soft',
        alignment: 'left'
      },
      {
        id: uid(),
        type: 'stats',
        title: 'Indicadores clave',
        items: [
          { label: 'Disponibilidad', value: '99.94%' },
          { label: 'Costo', value: '-18%' },
          { label: 'Incidentes', value: '3' },
          { label: 'Cobertura', value: '84%' }
        ],
        tone: 'highlight'
      },
      {
        id: uid(),
        type: 'grid',
        title: 'Especificaciones del nodo',
        items: [
          { label: 'CPU', value: '16 vCPU' },
          { label: 'RAM', value: '64 GB DDR4' },
          { label: 'SO', value: 'Ubuntu 22.04 LTS' },
          { label: 'Región', value: 'us-east-1' }
        ],
        columns: 2
      },
      {
        id: uid(),
        type: 'image',
        title: 'Arquitectura objetivo',
        imageQuery: 'architecture diagram system structure',
        imageUrl: '',
        caption: 'Topología objetivo para consolidación de servicios.',
        alt: 'Diagrama de arquitectura',
        fit: 'cover'
      }
    ]
  },
  {
    id: 'brand-deck',
    label: 'Brand deck',
    themeId: 'copper',
    paletteId: 'copper',
    coverMode: 'split',
    title: 'PRESENTACIÓN DE MARCA',
    subtitle: 'Narrativa visual, identidad y mensajes clave',
    author: 'Creative Studio',
    company: 'Brand Lab',
    date: new Date().toLocaleDateString('es-ES'),
    sections: [
      {
        id: uid(),
        type: 'quote',
        title: 'Idea central',
        quote: 'Una gran marca no se recuerda por lo que dice, sino por cómo hace sentir.',
        cite: 'Dirección creativa',
        tone: 'accent'
      },
      {
        id: uid(),
        type: 'list',
        title: 'Pilares',
        items: ['Claridad de mensaje', 'Consistencia visual', 'Sistema flexible', 'Escalabilidad'],
        ordered: false
      },
      {
        id: uid(),
        type: 'image',
        title: 'Mood visual',
        imageQuery: 'creative brand cover marketing team',
        imageUrl: '',
        caption: 'Composición para portada y aperturas de sección.',
        alt: 'Mood visual de marca',
        fit: 'cover'
      }
    ]
  }
];

const TEMPLATES = STRUCTURES;

const IMAGE_LIBRARY = [
  {
    id: 'cloud-ops',
    keywords: ['cloud', 'infra', 'ops', 'server', 'datacenter'],
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    credit: 'infraestructura'
  },
  {
    id: 'creative-work',
    keywords: ['design', 'brand', 'creative', 'cover', 'marketing'],
    url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
    credit: 'creatividad'
  },
  {
    id: 'product-team',
    keywords: ['team', 'product', 'strategy', 'meeting', 'report'],
    url: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    credit: 'equipo'
  },
  {
    id: 'data-grid',
    keywords: ['data', 'analytics', 'dashboard', 'metrics', 'numbers'],
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    credit: 'analítica'
  },
  {
    id: 'architecture',
    keywords: ['architecture', 'diagram', 'system', 'flow', 'structure'],
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    credit: 'arquitectura'
  },
  {
    id: 'paper-notes',
    keywords: ['writing', 'paper', 'notes', 'brief', 'summary'],
    url: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    credit: 'notas'
  }
];

function uid() {
  return globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 10);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getTheme(id) {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

function getPalette(id) {
  return PALETTES.find((palette) => palette.id === id) ?? PALETTES[0];
}

function getFont(id) {
  return FONT_PAIRS.find((font) => font.id === id) ?? FONT_PAIRS[0];
}

function getStructure(id) {
  return STRUCTURES.find((template) => template.id === id) ?? STRUCTURES[0];
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const value = clean.length === 3 ? clean.split('').map((char) => char + char).join('') : clean;
  const int = Number.parseInt(value, 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255
  };
}

function rgbToHex({ r, g, b }) {
  return `#${[r, g, b]
    .map((value) => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, '0'))
    .join('')}`;
}

function mixHex(a, b, weight) {
  const from = hexToRgb(a);
  const to = hexToRgb(b);
  return rgbToHex({
    r: from.r + (to.r - from.r) * weight,
    g: from.g + (to.g - from.g) * weight,
    b: from.b + (to.b - from.b) * weight
  });
}

function derivePalette(accent) {
  const deep = mixHex(accent, '#000000', 0.28);
  const strong = mixHex(accent, '#000000', 0.12);
  const soft = mixHex(accent, '#ffffff', 0.82);
  const muted = mixHex(accent, '#ffffff', 0.9);
  const tint = mixHex(accent, '#ffffff', 0.7);
  const border = mixHex(accent, '#ffffff', 0.58);
  const contrast = '#ffffff';

  return {
    accent,
    accentStrong: strong,
    accentDeep: deep,
    accentSoft: soft,
    accentMuted: muted,
    accentTint: tint,
    accentBorder: border,
    accentContrast: contrast
  };
}

function fallbackImage(query) {
  const normalized = normalize(query);
  return (
    IMAGE_LIBRARY.find((asset) => asset.keywords.some((keyword) => normalized.includes(keyword)))?.url ||
    IMAGE_LIBRARY[0].url
  );
}

function createSection(type, overrides = {}) {
  const base = {
    id: uid(),
    type,
    title: overrides.title ?? defaultSectionTitle(type),
    tone: overrides.tone ?? 'default',
    alignment: overrides.alignment ?? 'left',
    spacing: overrides.spacing ?? 'regular'
  };

  switch (type) {
    case 'text':
      return {
        ...base,
        content: 'Escribe aquí un bloque de texto con jerarquía y ritmo visual.',
        emphasis: 'none',
        ...overrides
      };
    case 'list':
      return {
        ...base,
        items: ['Primer punto', 'Segundo punto', 'Tercer punto'],
        ordered: false,
        ...overrides
      };
    case 'grid':
      return {
        ...base,
        items: [
          { label: 'Etiqueta', value: 'Valor' },
          { label: 'Etiqueta', value: 'Valor' }
        ],
        columns: 2,
        ...overrides
      };
    case 'stats':
      return {
        ...base,
        items: [
          { label: 'Métrica', value: '42' },
          { label: 'Métrica', value: '18%' }
        ],
        ...overrides
      };
    case 'quote':
      return {
        ...base,
        quote: 'Una cita bien posicionada aporta pausa, foco y autoridad.',
        cite: 'Autor o referencia',
        ...overrides
      };
    case 'image':
      return {
        ...base,
        imageQuery: overrides.imageQuery ?? base.title,
        imageUrl: overrides.imageUrl ?? fallbackImage(overrides.imageQuery ?? base.title),
        caption: overrides.caption ?? 'Imagen vinculada a la estructura del documento.',
        alt: overrides.alt ?? base.title,
        fit: overrides.fit ?? 'cover',
        badge: overrides.badge ?? 'Auto',
        ...overrides
      };
    case 'divider':
      return {
        ...base,
        label: 'Separador de sección',
        ...overrides
      };
    default:
      return base;
  }
}

function defaultSectionTitle(type) {
  return {
    text: 'Bloque de texto',
    list: 'Lista de puntos',
    grid: 'Tabla de datos',
    stats: 'Indicadores',
    quote: 'Cita destacada',
    image: 'Bloque de imagen',
    divider: 'Separador'
  }[type] ?? 'Sección';
}

function createInitialDocument() {
  const template = STRUCTURES[0];
  const palette = getPalette(template.paletteId);
  return {
    templateId: template.id,
    structureId: template.id,
    themeId: template.themeId,
    fontId: template.fontId ?? 'product',
    coverMode: template.coverMode,
    coverId: template.coverMode,
    paletteId: template.paletteId,
    accent: palette.accent,
    title: template.title,
    subtitle: template.subtitle,
    author: template.author,
    company: template.company,
    date: template.date,
    accentLabel: 'PDF Builder',
    summary:
      'Crea documentos de alta calidad con edición modular, estructura controlada, cobertura visual y temas listos para exportar.',
    pageSize: 'A4',
    sections: template.sections.map((section) => ({
      ...section,
      imageUrl: section.type === 'image' ? fallbackImage(section.imageQuery || section.title) : section.imageUrl
    }))
  };
}

function normalizeImportedDocument(parsed) {
  const base = createInitialDocument();
  const importedSections = Array.isArray(parsed.sections)
    ? parsed.sections.map((section) => ({
        ...createSection(section.type || 'text', section),
        ...section,
        id: section.id || uid(),
        imageUrl: section.type === 'image' && !section.imageUrl ? fallbackImage(section.imageQuery || section.title) : section.imageUrl
      }))
    : base.sections;

  const palette = parsed.paletteId ? getPalette(parsed.paletteId) : null;
  const accent = parsed.accent || palette?.accent || base.accent;

  return {
    ...base,
    ...parsed,
    templateId: parsed.templateId || parsed.structureId || base.templateId,
    structureId: parsed.structureId || parsed.templateId || base.structureId,
    coverMode: parsed.coverMode || parsed.coverId || base.coverMode,
    coverId: parsed.coverId || parsed.coverMode || base.coverId,
    paletteId: parsed.paletteId || base.paletteId,
    accent,
    sections: importedSections.map((section) =>
      section.type === 'image' && !section.imageUrl ? { ...section, imageUrl: fallbackImage(section.imageQuery || section.title) } : section
    )
  };
}

function loadDocumentState() {
  try {
    const raw = localStorage.getItem(DOCUMENT_STORAGE_KEY);
    if (!raw) return createInitialDocument();
    const parsed = JSON.parse(raw);
    return normalizeImportedDocument(parsed);
  } catch {
    return createInitialDocument();
  }
}

function loadLibraryState() {
  try {
    const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (!raw) {
      return {
        themes: [],
        structures: [],
        covers: [],
        palettes: []
      };
    }

    const parsed = JSON.parse(raw);
    return {
      themes: Array.isArray(parsed.themes) ? parsed.themes : [],
      structures: Array.isArray(parsed.structures) ? parsed.structures : [],
      covers: Array.isArray(parsed.covers) ? parsed.covers : [],
      palettes: Array.isArray(parsed.palettes) ? parsed.palettes : []
    };
  } catch {
    return {
      themes: [],
      structures: [],
      covers: [],
      palettes: []
    };
  }
}

function saveDocumentState(state) {
  localStorage.setItem(DOCUMENT_STORAGE_KEY, JSON.stringify(state));
}

function saveLibraryState(state) {
  localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(state));
}

function autoImageFor(section, doc) {
  const query = normalize([section.title, section.caption, section.imageQuery, doc.title, doc.subtitle].filter(Boolean).join(' '));
  const match = IMAGE_LIBRARY.find((asset) => asset.keywords.some((keyword) => query.includes(keyword)));
  return match?.url ?? fallbackImage(query);
}

function isProbablyXml(name, type, text) {
  return /xml/i.test(name) || /xml/i.test(type) || /^\s*</.test(text) && /<document[\s>]/i.test(text);
}

function parseHtmlImport(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const title = doc.querySelector('title')?.textContent?.trim() || doc.querySelector('h1')?.textContent?.trim() || 'Documento importado';
  const subtitle = doc.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() || '';
  const author = doc.querySelector('meta[name="author"]')?.getAttribute('content')?.trim() || '';
  const company = doc.querySelector('meta[name="company"]')?.getAttribute('content')?.trim() || '';
  const paletteId = doc.documentElement.getAttribute('data-pdfsf-palette') || '';
  const themeId = doc.documentElement.getAttribute('data-pdfsf-theme') || '';
  const coverMode = doc.documentElement.getAttribute('data-pdfsf-cover') || '';
  const body = doc.body;
  const sections = [];

  const pushTextBlock = (heading, content) => {
    const text = content.replace(/\s+/g, ' ').trim();
    if (!text && !heading) return;
    sections.push(
      createSection('text', {
        title: heading || 'Bloque importado',
        content: text || 'Contenido importado desde HTML.'
      })
    );
  };

  const candidates = Array.from(body.querySelectorAll('[data-pdfsf-section]'));
  if (candidates.length) {
    candidates.forEach((node) => {
      sections.push(parseSectionNode(node, 'html'));
    });
  } else {
    let currentHeading = '';
    let currentContent = [];
    Array.from(body.children).forEach((node) => {
      const tag = node.tagName.toLowerCase();
      if (/^h[1-6]$/.test(tag)) {
        if (currentHeading || currentContent.length) {
          pushTextBlock(currentHeading, currentContent.join('\n'));
        }
        currentHeading = node.textContent.trim();
        currentContent = [];
        return;
      }

      const parsed = parseLooseHtmlNode(node);
      if (parsed?.length) {
        if (currentHeading) {
          pushTextBlock(currentHeading, currentContent.concat(parsed.join('\n')).join('\n'));
          currentHeading = '';
          currentContent = [];
        } else {
          sections.push(...parsed);
        }
        return;
      }

      const text = node.textContent?.trim();
      if (text) currentContent.push(text);
    });

    if (currentHeading || currentContent.length) {
      pushTextBlock(currentHeading, currentContent.join('\n'));
    }
  }

  return {
    title,
    subtitle,
    author,
    company,
    paletteId,
    themeId,
    coverMode,
    sections: sections.length ? sections : [createSection('text', { title: 'Contenido importado', content: body.textContent.trim() })]
  };
}

function parseLooseHtmlNode(node) {
  const tag = node.tagName.toLowerCase();
  if (tag === 'img') {
    return [
      createSection('image', {
        title: node.getAttribute('alt') || 'Imagen importada',
        imageUrl: node.getAttribute('src') || fallbackImage(node.getAttribute('alt') || node.getAttribute('src') || ''),
        caption: node.getAttribute('title') || node.getAttribute('alt') || '',
        alt: node.getAttribute('alt') || 'Imagen importada',
        badge: 'HTML'
      })
    ];
  }

  if (tag === 'ul' || tag === 'ol') {
    return [
      createSection('list', {
        title: node.getAttribute('data-title') || node.previousElementSibling?.textContent?.trim() || 'Lista importada',
        items: Array.from(node.querySelectorAll('li')).map((item) => item.textContent.trim()),
        ordered: tag === 'ol'
      })
    ];
  }

  if (tag === 'figure') {
    const img = node.querySelector('img');
    if (img) {
      return [
        createSection('image', {
          title: node.getAttribute('data-title') || img.getAttribute('alt') || 'Figura importada',
          imageUrl: img.getAttribute('src') || fallbackImage(img.getAttribute('alt') || ''),
          caption: node.querySelector('figcaption')?.textContent?.trim() || img.getAttribute('title') || '',
          alt: img.getAttribute('alt') || node.getAttribute('data-title') || 'Figura importada',
          badge: 'HTML'
        })
      ];
    }
  }

  if (tag === 'hr') {
    return [createSection('divider', { title: 'Separador importado', label: 'Importado desde HTML' })];
  }

  const text = node.textContent?.trim();
  if (!text) return [];
  return [
    createSection('text', {
      title: node.getAttribute('data-title') || 'Bloque importado',
      content: text
    })
  ];
}

function parseSectionNode(node, sourceType) {
  const type = (node.getAttribute('data-pdfsf-type') || node.getAttribute('type') || node.tagName.toLowerCase()).toLowerCase();
  const title = node.getAttribute('data-pdfsf-title') || node.getAttribute('title') || node.querySelector('title')?.textContent?.trim() || defaultSectionTitle(type);
  const text = node.textContent?.trim() || '';

  if (type === 'image' || node.querySelector('img')) {
    const img = node.querySelector('img');
    return createSection('image', {
      title,
      imageUrl: node.getAttribute('data-pdfsf-src') || img?.getAttribute('src') || fallbackImage(title),
      caption: node.getAttribute('data-pdfsf-caption') || node.querySelector('caption, figcaption')?.textContent?.trim() || '',
      alt: node.getAttribute('data-pdfsf-alt') || img?.getAttribute('alt') || title,
      badge: sourceType === 'xml' ? 'XML' : 'HTML'
    });
  }

  if (type === 'list') {
    return createSection('list', {
      title,
      ordered: node.getAttribute('data-pdfsf-ordered') === 'true',
      items: Array.from(node.querySelectorAll('item, li')).map((item) => item.textContent.trim()).filter(Boolean)
    });
  }

  if (type === 'grid' || type === 'stats') {
    const items = Array.from(node.querySelectorAll('item, row, entry')).map((item) => ({
      label: item.getAttribute('label') || item.querySelector('label')?.textContent?.trim() || item.querySelector('key')?.textContent?.trim() || 'Etiqueta',
      value: item.getAttribute('value') || item.querySelector('value')?.textContent?.trim() || item.textContent.trim()
    }));
    return createSection(type === 'grid' ? 'grid' : 'stats', {
      title,
      items: items.length ? items : createSection(type === 'grid' ? 'grid' : 'stats').items
    });
  }

  if (type === 'quote') {
    return createSection('quote', {
      title,
      quote: node.querySelector('quote')?.textContent?.trim() || text,
      cite: node.querySelector('cite')?.textContent?.trim() || node.getAttribute('data-pdfsf-cite') || ''
    });
  }

  if (type === 'divider') {
    return createSection('divider', {
      title,
      label: node.getAttribute('data-pdfsf-label') || title
    });
  }

  return createSection('text', {
    title,
    content: node.querySelector('content')?.textContent?.trim() || text
  });
}

function parseXmlImport(xml) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'application/xml');
  if (doc.querySelector('parsererror')) {
    throw new Error('El XML no es válido.');
  }

  const root = doc.querySelector('document') || doc.documentElement;
  const title = root.getAttribute('title') || root.querySelector('title')?.textContent?.trim() || 'Documento importado';
  const subtitle = root.getAttribute('subtitle') || root.querySelector('subtitle')?.textContent?.trim() || '';
  const author = root.getAttribute('author') || root.querySelector('author')?.textContent?.trim() || '';
  const company = root.getAttribute('company') || root.querySelector('company')?.textContent?.trim() || '';
  const paletteId = root.getAttribute('palette') || root.getAttribute('paletteId') || '';
  const themeId = root.getAttribute('theme') || root.getAttribute('themeId') || '';
  const coverMode = root.getAttribute('cover') || root.getAttribute('coverMode') || '';
  const sections = Array.from(root.querySelectorAll(':scope > section, :scope > sections > section')).map((node) =>
    parseSectionNode(node, 'xml')
  );

  return {
    title,
    subtitle,
    author,
    company,
    paletteId,
    themeId,
    coverMode,
    sections: sections.length ? sections : [createSection('text', { title: 'Contenido importado', content: root.textContent.trim() })]
  };
}

function parsePresetPack(json) {
  const parsed = JSON.parse(json);
  const normalizeTheme = (item) => ({
    id: item.id || uid(),
    label: item.label || item.name || 'Tema importado',
    accent: item.accent || item.palette?.accent || '#8b5cf6',
    accent2: item.accent2 || item.palette?.accent2 || mixHex(item.accent || '#8b5cf6', '#ffffff', 0.35),
    paper: item.paper || '#ffffff',
    canvas: item.canvas || '#0b1020',
    ui: item.ui || '#11182c'
  });
  const normalizePalette = (item) => ({
    id: item.id || uid(),
    label: item.label || item.name || 'Paleta importada',
    accent: item.accent || '#8b5cf6'
  });
  const normalizeCover = (item) => ({
    id: item.id || uid(),
    label: item.label || item.name || 'Portada importada',
    description: item.description || '',
    coverMode: item.coverMode || item.mode || 'full'
  });
  const normalizeStructure = (item) => normalizeImportedDocument(item);

  return {
    themes: Array.isArray(parsed.themes) ? parsed.themes.map(normalizeTheme) : [],
    palettes: Array.isArray(parsed.palettes) ? parsed.palettes.map(normalizePalette) : [],
    covers: Array.isArray(parsed.covers) ? parsed.covers.map(normalizeCover) : [],
    structures: Array.isArray(parsed.structures) ? parsed.structures.map(normalizeStructure) : []
  };
}

function mergeById(base, incoming) {
  const map = new Map(base.map((item) => [item.id, item]));
  incoming.forEach((item) => {
    map.set(item.id, item);
  });
  return Array.from(map.values());
}

function exportableSection(section) {
  if (section.type === 'image' && section.imageUrl?.startsWith('data:')) {
    return { ...section };
  }
  return section;
}

function App() {
  const [documentState, setDocumentState] = useState(loadDocumentState);
  const [libraryState, setLibraryState] = useState(loadLibraryState);
  const [previewMode, setPreviewMode] = useState('live');
  const [directEditEnabled, setDirectEditEnabled] = useState(true);
  const [selectedPreviewId, setSelectedPreviewId] = useState(null);
  const [draggedSectionId, setDraggedSectionId] = useState(null);
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const stored = Number(localStorage.getItem('pdfsf-sidebar-width-v3'));
    return Number.isFinite(stored) ? stored : 360;
  });
  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const [importMessage, setImportMessage] = useState('Importa HTML, XML o bibliotecas JSON para enriquecer el documento.');

  const availableThemes = useMemo(() => mergeById(THEMES, libraryState.themes), [libraryState.themes]);
  const availableStructures = useMemo(() => mergeById(STRUCTURES, libraryState.structures), [libraryState.structures]);
  const availableCovers = useMemo(() => mergeById(COVER_MODES, libraryState.covers), [libraryState.covers]);
  const availablePalettes = useMemo(() => mergeById(PALETTES, libraryState.palettes), [libraryState.palettes]);

  useEffect(() => {
    saveDocumentState(documentState);
  }, [documentState]);

  useEffect(() => {
    saveLibraryState(libraryState);
  }, [libraryState]);

  useEffect(() => {
    localStorage.setItem('pdfsf-sidebar-width-v3', String(sidebarWidth));
  }, [sidebarWidth]);

  useEffect(() => {
    if (!isResizingSidebar) return;

    const handleMove = (event) => {
      const nextWidth = clamp(event.clientX, 300, Math.min(560, window.innerWidth * 0.46));
      setSidebarWidth(nextWidth);
    };

    const handleUp = () => setIsResizingSidebar(false);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    document.body.classList.add('is-resizing-sidebar');

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      document.body.classList.remove('is-resizing-sidebar');
    };
  }, [isResizingSidebar]);

  const theme = availableThemes.find((item) => item.id === documentState.themeId) ?? getTheme(documentState.themeId);
  const font = getFont(documentState.fontId);
  const selectedPalette = availablePalettes.find((item) => item.id === documentState.paletteId) ?? getPalette(documentState.paletteId);
  const palette = derivePalette(documentState.accent || selectedPalette.accent);
  const selectedSection = documentState.sections.find((section) => section.id === selectedPreviewId) || null;
  const selectedSectionIndex = selectedSection
    ? documentState.sections.findIndex((section) => section.id === selectedSection.id)
    : -1;

  const stats = useMemo(() => {
    const words = documentState.sections.reduce((count, section) => {
      if (section.type === 'text') return count + section.content.split(/\s+/).filter(Boolean).length;
      if (section.type === 'quote') return count + section.quote.split(/\s+/).filter(Boolean).length;
      if (section.type === 'list') return count + section.items.join(' ').split(/\s+/).filter(Boolean).length;
      return count;
    }, 0);
    return {
      sections: documentState.sections.length,
      words,
      images: documentState.sections.filter((section) => section.type === 'image').length
    };
  }, [documentState.sections]);

  const previewVars = {
    '--accent': palette.accent,
    '--accent-2': palette.accentStrong,
    '--accent-soft': palette.accentSoft,
    '--accent-muted': palette.accentMuted,
    '--accent-tint': palette.accentTint,
    '--accent-border': palette.accentBorder,
    '--accent-contrast': palette.accentContrast,
    '--paper': theme.paper,
    '--canvas': theme.canvas,
    '--ui': theme.ui,
    '--heading-font': font.heading,
    '--body-font': font.body
  };

  function updateDocument(patch) {
    setDocumentState((current) => ({ ...current, ...patch }));
  }

  function updateAccent(accent) {
    updateDocument({
      accent,
      paletteId: 'custom'
    });
  }

  function updateSection(sectionId, patch) {
    setDocumentState((current) => ({
      ...current,
      sections: current.sections.map((section) => (section.id === sectionId ? { ...section, ...patch } : section))
    }));
  }

  function addSection(type) {
    const newSection = createSection(type);
    setDocumentState((current) => ({
      ...current,
      sections: [...current.sections, newSection]
    }));
    setSelectedPreviewId(newSection.id);
  }

  function removeSection(sectionId) {
    setDocumentState((current) => ({
      ...current,
      sections: current.sections.filter((section) => section.id !== sectionId)
    }));
    if (selectedPreviewId === sectionId) setSelectedPreviewId(null);
  }

  function duplicateSection(sectionId) {
    setDocumentState((current) => {
      const source = current.sections.find((section) => section.id === sectionId);
      if (!source) return current;
      const duplicate = { ...JSON.parse(JSON.stringify(source)), id: uid(), title: `${source.title} (copia)` };
      return {
        ...current,
        sections: current.sections.flatMap((section) => (section.id === sectionId ? [section, duplicate] : [section]))
      };
    });
  }

  function moveSection(sectionId, direction) {
    setDocumentState((current) => {
      const index = current.sections.findIndex((section) => section.id === sectionId);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= current.sections.length) return current;
      const next = [...current.sections];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...current, sections: next };
    });
  }

  function moveSectionTo(sectionId, targetIndex) {
    setDocumentState((current) => {
      const sourceIndex = current.sections.findIndex((section) => section.id === sectionId);
      if (sourceIndex < 0 || targetIndex < 0 || targetIndex >= current.sections.length || sourceIndex === targetIndex) {
        return current;
      }

      const next = [...current.sections];
      const [moved] = next.splice(sourceIndex, 1);
      const insertIndex = sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
      next.splice(Math.max(0, Math.min(insertIndex, next.length)), 0, moved);
      return { ...current, sections: next };
    });
  }

  function applyStructure(structureId) {
    const template = availableStructures.find((item) => item.id === structureId) ?? getStructure(structureId);
    const structurePalette = availablePalettes.find((item) => item.id === template.paletteId) ?? getPalette(template.paletteId || 'aurora');
    setDocumentState({
      templateId: template.id,
      structureId: template.id,
      themeId: template.themeId || documentState.themeId,
      fontId: template.fontId || documentState.fontId,
      coverMode: template.coverMode || documentState.coverMode,
      coverId: template.coverId || template.coverMode || documentState.coverId,
      paletteId: template.paletteId || structurePalette.id,
      accent: structurePalette.accent,
      title: template.title,
      subtitle: template.subtitle,
      author: template.author,
      company: template.company,
      date: template.date,
      accentLabel: 'PDF Builder',
      summary:
        template.id === 'cloud-audit'
          ? 'Crea documentos técnicos con foco en estructura, rendimiento, cobertura visual y exportación rápida.'
          : 'Crea una narrativa visual elegante con secciones flexibles y una portada limpia.',
      pageSize: 'A4',
      sections: template.sections.map((section) => ({
        ...section,
        imageUrl: section.type === 'image' ? fallbackImage(section.imageQuery || section.title) : section.imageUrl
      }))
    });
  }

  function applyCover(coverId) {
    const cover = availableCovers.find((item) => item.id === coverId) ?? COVER_MODES.find((item) => item.id === coverId);
    if (!cover) return;
    updateDocument({
      coverId: cover.id,
      coverMode: cover.coverMode || cover.id
    });
  }

  function resetToDefault() {
    setDocumentState(createInitialDocument());
    setSelectedPreviewId(null);
  }

  function triggerExport() {
    window.print();
  }

  function autoFillImage(sectionId) {
    setDocumentState((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId && section.type === 'image'
          ? {
              ...section,
              imageUrl: autoImageFor(section, current),
              caption: section.caption || `Imagen auto importada para ${section.title.toLowerCase()}`,
              alt: section.alt || section.title
            }
          : section
      )
    }));
  }

  function handleImageUpload(sectionId, file) {
    const reader = new FileReader();
    reader.onload = () => {
      updateSection(sectionId, { imageUrl: String(reader.result), badge: 'Local' });
    };
    reader.readAsDataURL(file);
  }

  function handlePreviewSectionChange(sectionId, patch) {
    if (sectionId === '__doc__') {
      updateDocument(patch);
      return;
    }
    updateSection(sectionId, patch);
  }

  function handlePreviewSelection(sectionId) {
    setSelectedPreviewId(sectionId);
    window.requestAnimationFrame(() => {
      document.querySelector(`[data-preview-section-id="${sectionId}"]`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    });
  }

  function updateSelectedSection(patch) {
    if (!selectedSection) return;
    updateSection(selectedSection.id, patch);
  }

  function selectedImageFile(file) {
    if (!selectedSection || selectedSection.type !== 'image') return;
    handleImageUpload(selectedSection.id, file);
  }

  function handlePreviewDrop(sectionId, targetIndex) {
    if (!draggedSectionId || draggedSectionId === sectionId) return;
    moveSectionTo(draggedSectionId, targetIndex);
    setDraggedSectionId(null);
  }

  async function importContentFile(file) {
    try {
      const text = await file.text();
      const lower = file.name.toLowerCase();
      const imported = isProbablyXml(file.name, file.type, text) || lower.endsWith('.xml') ? parseXmlImport(text) : parseHtmlImport(text);
      setDocumentState((current) => {
        const structure = normalizeImportedDocument({
          ...current,
          ...imported,
          sections: imported.sections
        });
        return {
          ...current,
          ...structure,
          templateId: current.templateId,
          structureId: current.structureId,
          coverMode: structure.coverMode || current.coverMode,
          coverId: structure.coverId || current.coverId,
          paletteId: structure.paletteId || current.paletteId,
          accent: structure.accent || current.accent,
          sections: structure.sections
        };
      });
      setImportMessage(`Contenido importado desde ${file.name}.`);
    } catch (error) {
      setImportMessage(`No se pudo importar ${file.name}: ${error.message}`);
    }
  }

  async function importPresetFile(file) {
    try {
      const text = await file.text();
      const pack = parsePresetPack(text);
      setLibraryState((current) => ({
        themes: mergeById(current.themes, pack.themes),
        structures: mergeById(current.structures, pack.structures),
        covers: mergeById(current.covers, pack.covers),
        palettes: mergeById(current.palettes, pack.palettes)
      }));
      setImportMessage(`Biblioteca importada desde ${file.name}.`);
    } catch (error) {
      setImportMessage(`No se pudo importar ${file.name}: ${error.message}`);
    }
  }

  function applyPalette(paletteId) {
    const nextPalette = availablePalettes.find((item) => item.id === paletteId) ?? getPalette(paletteId);
    updateDocument({
      paletteId: nextPalette.id,
      accent: nextPalette.accent
    });
  }

  function startSidebarResize(event) {
    event.preventDefault();
    setIsResizingSidebar(true);
  }

  return (
    <div
      className={`builder-shell ${selectedSection ? 'has-selection' : ''}`}
      style={{ ...previewVars, '--sidebar-width': `${sidebarWidth}px` }}
    >
      <aside className="editor-panel">
        <div className="brand-card">
          <div className="brand-mark">
            <FileText size={26} />
          </div>
          <div>
            <p className="eyebrow">{documentState.accentLabel}</p>
            <h1>PDFsF</h1>
            <p className="muted">Document builder con temas, tipografías y contenido modular.</p>
          </div>
        </div>

        <div className="panel-stack">
          <ControlGroup title="Base del documento" icon={<LayoutTemplate size={16} />}>
            <div className="template-grid">
              {availableStructures.map((template) => (
                <button
                  key={template.id}
                  className={`chip ${documentState.templateId === template.id ? 'chip-active' : ''}`}
                  onClick={() => applyStructure(template.id)}
                >
                  {template.label}
                </button>
              ))}
            </div>
            <label className="field">
              <span>Título</span>
              <input value={documentState.title} onChange={(e) => updateDocument({ title: e.target.value })} />
            </label>
            <label className="field">
              <span>Subtítulo</span>
              <textarea rows={2} value={documentState.subtitle} onChange={(e) => updateDocument({ subtitle: e.target.value })} />
            </label>
            <div className="field-row">
              <label className="field">
                <span>Autor</span>
                <input value={documentState.author} onChange={(e) => updateDocument({ author: e.target.value })} />
              </label>
              <label className="field">
                <span>Empresa</span>
                <input value={documentState.company} onChange={(e) => updateDocument({ company: e.target.value })} />
              </label>
            </div>
            <label className="field">
              <span>Resumen</span>
              <textarea rows={3} value={documentState.summary} onChange={(e) => updateDocument({ summary: e.target.value })} />
            </label>
          </ControlGroup>

          <ControlGroup title="Portada, tema y tipografía" icon={<Sparkles size={16} />}>
            <div className="choice-grid">
              {availableCovers.map((mode) => (
                <button
                  key={mode.id}
                  className={`choice-card ${documentState.coverId === mode.id || documentState.coverMode === mode.id ? 'choice-card-active' : ''}`}
                  onClick={() => applyCover(mode.id)}
                >
                  <strong>{mode.label}</strong>
                  <span>{mode.description}</span>
                </button>
              ))}
            </div>
            <div className="field-row">
              <label className="field">
                <span>Tema</span>
                <select value={documentState.themeId} onChange={(e) => updateDocument({ themeId: e.target.value })}>
                  {availableThemes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Fuente</span>
                <select value={documentState.fontId} onChange={(e) => updateDocument({ fontId: e.target.value })}>
                  {FONT_PAIRS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="field-row">
              <label className="field">
                <span>Paleta</span>
                <select value={documentState.paletteId === 'custom' ? 'custom' : documentState.paletteId} onChange={(e) => {
                  if (e.target.value === 'custom') {
                    updateAccent(documentState.accent || selectedPalette.accent);
                    return;
                  }
                  applyPalette(e.target.value);
                }}>
                  <option value="custom">Personalizada</option>
                  {availablePalettes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Accent</span>
                <input type="color" value={documentState.accent} onChange={(e) => updateAccent(e.target.value)} />
              </label>
            </div>
            <label className="field">
              <span>Fecha</span>
              <input value={documentState.date} onChange={(e) => updateDocument({ date: e.target.value })} />
            </label>
          </ControlGroup>

          <ControlGroup title="Importar contenido y biblioteca" icon={<FileUp size={16} />}>
            <div className="import-grid">
              <label className="import-card">
                <Workflow size={18} />
                <strong>HTML / XML</strong>
                <span>Importa texto, listas, imágenes y metadatos.</span>
                <input
                  type="file"
                  accept=".html,.htm,.xhtml,.xml,text/html,text/xml,application/xml"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) await importContentFile(file);
                    e.target.value = '';
                  }}
                />
              </label>
              <label className="import-card">
                <CodeXml size={18} />
                <strong>Biblioteca JSON</strong>
                <span>Importa temas, estructuras, portadas y paletas.</span>
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) await importPresetFile(file);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            <p className="import-message">{importMessage}</p>
          </ControlGroup>
        </div>
      </aside>

      <div className="sidebar-resizer" onPointerDown={startSidebarResize} role="separator" aria-orientation="vertical" />

      <main className="preview-panel">
        <div className="tool-ribbon">
          <div className="tool-ribbon-header">
            <div className="tool-ribbon-title">
              <p className="eyebrow">Vista previa</p>
              <h2>{documentState.title}</h2>
              <p className="muted">{documentState.subtitle}</p>
            </div>

            <div className="toolbar-metrics">
              <Metric label="Secciones" value={stats.sections} />
              <Metric label="Palabras" value={stats.words} />
              <Metric label="Imágenes" value={stats.images} />
              <button className="ghost-btn" onClick={() => setPreviewMode((mode) => (mode === 'live' ? 'focus' : 'live'))}>
                <Eye size={16} />
                {previewMode === 'live' ? 'Focus' : 'Live'}
              </button>
            </div>
          </div>

          <div className="tool-group">
            <span className="tool-label">Plantillas</span>
            {availableStructures.map((template) => (
              <button
                key={template.id}
                className={`tool-chip ${documentState.templateId === template.id ? 'active' : ''}`}
                onClick={() => applyStructure(template.id)}
              >
                {template.label}
              </button>
            ))}
          </div>

          <div className="tool-group">
            <span className="tool-label">Bloques</span>
            <ToolIconButton label="Texto" icon={<Type size={14} />} onClick={() => addSection('text')} />
            <ToolIconButton label="Lista" icon={<Hash size={14} />} onClick={() => addSection('list')} />
            <ToolIconButton label="Grid" icon={<SlidersHorizontal size={14} />} onClick={() => addSection('grid')} />
            <ToolIconButton label="Stats" icon={<SlidersVertical size={14} />} onClick={() => addSection('stats')} />
            <ToolIconButton label="Cita" icon={<BookOpen size={14} />} onClick={() => addSection('quote')} />
            <ToolIconButton label="Imagen" icon={<FileImage size={14} />} onClick={() => addSection('image')} />
            <ToolIconButton label="Divider" icon={<ChevronRight size={14} />} onClick={() => addSection('divider')} />
          </div>

          <div className="tool-group tool-group-right">
            <button className="tool-chip" onClick={() => setDirectEditEnabled((value) => !value)}>
              <Check size={14} />
              {directEditEnabled ? 'Edición' : 'Vista'}
            </button>
            <button className="tool-chip" onClick={triggerExport}>
              <Download size={14} />
              Exportar
            </button>
            <button className="tool-chip" onClick={resetToDefault}>
              <RotateCcw size={14} />
              Reiniciar
            </button>
          </div>
        </div>

        <div className="preview-workspace">
          <div className={`workspace-grid ${previewMode}`}>
          <div className="canvas-shell">
            <article className="paper" data-cover={documentState.coverMode}>
              <DocumentPreview
                documentState={documentState}
                theme={theme}
                font={font}
                editMode={directEditEnabled}
                selectedSectionId={selectedPreviewId}
                onSelectSection={handlePreviewSelection}
                onSectionChange={handlePreviewSectionChange}
                onMoveSection={moveSection}
                onMoveSectionTo={moveSectionTo}
                onDuplicateSection={duplicateSection}
                onRemoveSection={removeSection}
                onDragStart={setDraggedSectionId}
                onDropSection={handlePreviewDrop}
                onAutoImage={autoFillImage}
                onUploadImage={handleImageUpload}
              />
            </article>
          </div>

          <aside className={`inspector-panel ${selectedSection ? 'open' : 'empty'}`}>
            <div className="inspector-card">
              <div className="inspector-header">
                <div>
                  <p className="eyebrow">Inspector</p>
                  <h3>{selectedSection ? selectedSection.title : 'Documento'}</h3>
                </div>
                <span className="inspector-badge">{selectedSection ? `#${selectedSectionIndex + 1}` : 'Global'}</span>
              </div>

              {!selectedSection ? (
                <div className="inspector-empty">
                  <p>Selecciona un bloque en la vista previa para editarlo aquí.</p>
                </div>
              ) : (
                <>
                  <div className="inspector-actions">
                    <button onClick={() => moveSection(selectedSection.id, -1)} disabled={selectedSectionIndex === 0}>
                      <ArrowUp size={14} />
                      Subir
                    </button>
                    <button onClick={() => moveSection(selectedSection.id, 1)} disabled={selectedSectionIndex === documentState.sections.length - 1}>
                      <ArrowDown size={14} />
                      Bajar
                    </button>
                    <button onClick={() => duplicateSection(selectedSection.id)}>
                      <Copy size={14} />
                      Duplicar
                    </button>
                    <button onClick={() => removeSection(selectedSection.id)} className="danger">
                      <Trash2 size={14} />
                      Borrar
                    </button>
                  </div>

                  <label className="field">
                    <span>Título</span>
                    <input value={selectedSection.title || ''} onChange={(e) => updateSelectedSection({ title: e.target.value })} />
                  </label>

                  <div className="field-row">
                    <label className="field">
                      <span>Tipo</span>
                      <input value={selectedSection.type} disabled />
                    </label>
                    <label className="field">
                      <span>Tono</span>
                      <select value={selectedSection.tone || 'default'} onChange={(e) => updateSelectedSection({ tone: e.target.value })}>
                        <option value="default">Default</option>
                        <option value="soft">Soft</option>
                        <option value="accent">Accent</option>
                        <option value="highlight">Highlight</option>
                      </select>
                    </label>
                  </div>

                  <label className="field">
                    <span>Posición</span>
                    <input type="range" min="1" max={Math.max(1, documentState.sections.length)} value={selectedSectionIndex + 1} onChange={(e) => moveSectionTo(selectedSection.id, Number(e.target.value) - 1)} />
                  </label>

                  {selectedSection.type === 'text' && (
                    <>
                      <label className="field">
                        <span>Contenido</span>
                        <textarea rows={8} value={selectedSection.content || ''} onChange={(e) => updateSelectedSection({ content: e.target.value })} />
                      </label>
                      <label className="field">
                        <span>Alineación</span>
                        <select value={selectedSection.alignment || 'left'} onChange={(e) => updateSelectedSection({ alignment: e.target.value })}>
                          <option value="left">Left</option>
                          <option value="center">Center</option>
                          <option value="right">Right</option>
                        </select>
                      </label>
                    </>
                  )}

                  {selectedSection.type === 'list' && (
                    <>
                      <label className="field">
                        <span>Items</span>
                        <textarea
                          rows={8}
                          value={(selectedSection.items || []).join('\n')}
                          onChange={(e) =>
                            updateSelectedSection({
                              items: e.target.value.split('\n').map((item) => item.trim()).filter(Boolean)
                            })
                          }
                        />
                      </label>
                      <label className="field">
                        <span>Formato</span>
                        <select value={selectedSection.ordered ? 'ordered' : 'bullets'} onChange={(e) => updateSelectedSection({ ordered: e.target.value === 'ordered' })}>
                          <option value="bullets">Bullets</option>
                          <option value="ordered">Ordered</option>
                        </select>
                      </label>
                    </>
                  )}

                  {selectedSection.type === 'grid' && (
                    <>
                      <label className="field">
                        <span>Columnas</span>
                        <input type="number" min="1" max="4" value={selectedSection.columns ?? 2} onChange={(e) => updateSelectedSection({ columns: clamp(Number(e.target.value || 2), 1, 4) })} />
                      </label>
                      <label className="field">
                        <span>Datos</span>
                        <textarea
                          rows={10}
                          value={(selectedSection.items || []).map((item) => `${item.label}: ${item.value}`).join('\n')}
                          onChange={(e) => {
                            const items = e.target.value
                              .split('\n')
                              .map((line) => line.trim())
                              .filter(Boolean)
                              .map((line) => {
                                const [label, ...rest] = line.split(':');
                                return { label: label.trim(), value: rest.join(':').trim() };
                              });
                            updateSelectedSection({ items: items.length ? items : [{ label: 'Etiqueta', value: 'Valor' }] });
                          }}
                        />
                      </label>
                    </>
                  )}

                  {selectedSection.type === 'stats' && (
                    <>
                      <label className="field">
                        <span>Datos</span>
                        <textarea
                          rows={10}
                          value={(selectedSection.items || []).map((item) => `${item.label}: ${item.value}`).join('\n')}
                          onChange={(e) => {
                            const items = e.target.value
                              .split('\n')
                              .map((line) => line.trim())
                              .filter(Boolean)
                              .map((line) => {
                                const [label, ...rest] = line.split(':');
                                return { label: label.trim(), value: rest.join(':').trim() };
                              });
                            updateSelectedSection({ items: items.length ? items : [{ label: 'Métrica', value: '0' }] });
                          }}
                        />
                      </label>
                    </>
                  )}

                  {selectedSection.type === 'quote' && (
                    <>
                      <label className="field">
                        <span>Cita</span>
                        <textarea rows={6} value={selectedSection.quote || ''} onChange={(e) => updateSelectedSection({ quote: e.target.value })} />
                      </label>
                      <label className="field">
                        <span>Autor</span>
                        <input value={selectedSection.cite || ''} onChange={(e) => updateSelectedSection({ cite: e.target.value })} />
                      </label>
                    </>
                  )}

                  {selectedSection.type === 'image' && (
                    <>
                      <label className="field">
                        <span>Caption</span>
                        <input value={selectedSection.caption || ''} onChange={(e) => updateSelectedSection({ caption: e.target.value })} />
                      </label>
                      <label className="field">
                        <span>Alt</span>
                        <input value={selectedSection.alt || ''} onChange={(e) => updateSelectedSection({ alt: e.target.value })} />
                      </label>
                      <label className="field">
                        <span>URL</span>
                        <input value={selectedSection.imageUrl || ''} onChange={(e) => updateSelectedSection({ imageUrl: e.target.value })} />
                      </label>
                      <label className="field">
                        <span>Auto import</span>
                        <input value={selectedSection.imageQuery || ''} onChange={(e) => updateSelectedSection({ imageQuery: e.target.value })} />
                      </label>
                      <div className="inspector-actions">
                        <button onClick={() => onAutoImage(selectedSection.id)}>
                          <Wand2 size={14} />
                          Auto
                        </button>
                        <label className="ghost-btn upload-inline">
                          <Upload size={14} />
                          Archivo
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) selectedImageFile(file);
                              e.target.value = '';
                            }}
                          />
                        </label>
                      </div>
                    </>
                  )}

                  {selectedSection.type === 'divider' && (
                    <label className="field">
                      <span>Etiqueta</span>
                      <input value={selectedSection.label || ''} onChange={(e) => updateSelectedSection({ label: e.target.value })} />
                    </label>
                  )}
                </>
              )}
            </div>
          </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

function ControlGroup({ title, icon, children }) {
  return (
    <section className="control-group">
      <div className="group-title">
        {icon}
        <h3>{title}</h3>
      </div>
      {children}
    </section>
  );
}

function ToolIconButton({ label, icon, onClick }) {
  return (
    <button className="tool-icon-btn" onClick={onClick}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function ActionButton({ label, icon, onClick }) {
  return (
    <button className="action-btn" onClick={onClick}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function SectionEditor({ section, index, total, onChange, onRemove, onDuplicate, onMove, onAutoImage, onUpload }) {
  return (
    <div className="section-editor">
      <div className="section-top">
        <div className="section-title-row">
          <span className="section-index">{index + 1}</span>
          <input
            className="section-title"
            value={section.title || ''}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="Título de sección"
          />
        </div>
        <div className="section-controls">
          <button onClick={() => onMove(-1)} disabled={index === 0}>
            <ArrowUp size={14} />
          </button>
          <button onClick={() => onMove(1)} disabled={index === total - 1}>
            <ArrowDown size={14} />
          </button>
          <button onClick={onDuplicate}>
            <Copy size={14} />
          </button>
          <button onClick={onRemove} className="danger">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="section-meta">
        <span className="type-pill">{section.type}</span>
        <select value={section.tone || 'default'} onChange={(e) => onChange({ tone: e.target.value })}>
          <option value="default">Default</option>
          <option value="soft">Soft</option>
          <option value="accent">Accent</option>
          <option value="highlight">Highlight</option>
        </select>
        <select value={section.alignment || 'left'} onChange={(e) => onChange({ alignment: e.target.value })}>
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>

      {section.type === 'text' && (
        <>
          <textarea rows={5} value={section.content || ''} onChange={(e) => onChange({ content: e.target.value })} />
          <label className="inline-field">
            <span>Énfasis</span>
            <select value={section.emphasis || 'none'} onChange={(e) => onChange({ emphasis: e.target.value })}>
              <option value="none">None</option>
              <option value="lead">Lead</option>
              <option value="quote">Quote</option>
            </select>
          </label>
        </>
      )}

      {section.type === 'list' && (
        <>
          <div className="stack">
            {(section.items || []).map((item, itemIndex) => (
              <div key={itemIndex} className="line-pair">
                <input
                  value={item}
                  onChange={(e) => {
                    const next = [...section.items];
                    next[itemIndex] = e.target.value;
                    onChange({ items: next });
                  }}
                />
                <button
                  className="tiny-btn"
                  onClick={() => {
                    const next = section.items.filter((_, idx) => idx !== itemIndex);
                    onChange({ items: next.length ? next : ['Nuevo punto'] });
                  }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
          <button className="link-btn" onClick={() => onChange({ items: [...section.items, 'Nuevo punto'] })}>
            + Añadir punto
          </button>
          <label className="inline-field">
            <span>Formato</span>
            <select value={section.ordered ? 'ordered' : 'bullets'} onChange={(e) => onChange({ ordered: e.target.value === 'ordered' })}>
              <option value="bullets">Bullets</option>
              <option value="ordered">Ordered</option>
            </select>
          </label>
        </>
      )}

      {section.type === 'grid' && (
        <>
          <label className="inline-field">
            <span>Columnas</span>
            <input
              type="number"
              min="1"
              max="4"
              value={section.columns ?? 2}
              onChange={(e) => onChange({ columns: clamp(Number(e.target.value || 2), 1, 4) })}
            />
          </label>
          <div className="stack">
            {(section.items || []).map((item, itemIndex) => (
              <div key={itemIndex} className="grid-editor">
                <input
                  value={item.label}
                  onChange={(e) => {
                    const next = [...section.items];
                    next[itemIndex] = { ...next[itemIndex], label: e.target.value };
                    onChange({ items: next });
                  }}
                  placeholder="Etiqueta"
                />
                <input
                  value={item.value}
                  onChange={(e) => {
                    const next = [...section.items];
                    next[itemIndex] = { ...next[itemIndex], value: e.target.value };
                    onChange({ items: next });
                  }}
                  placeholder="Valor"
                />
              </div>
            ))}
          </div>
          <button
            className="link-btn"
            onClick={() => onChange({ items: [...section.items, { label: 'Nueva etiqueta', value: 'Nuevo valor' }] })}
          >
            + Añadir fila
          </button>
        </>
      )}

      {section.type === 'stats' && (
        <>
          <div className="stack">
            {(section.items || []).map((item, itemIndex) => (
              <div key={itemIndex} className="grid-editor stats-editor">
                <input
                  value={item.label}
                  onChange={(e) => {
                    const next = [...section.items];
                    next[itemIndex] = { ...next[itemIndex], label: e.target.value };
                    onChange({ items: next });
                  }}
                  placeholder="Métrica"
                />
                <input
                  value={item.value}
                  onChange={(e) => {
                    const next = [...section.items];
                    next[itemIndex] = { ...next[itemIndex], value: e.target.value };
                    onChange({ items: next });
                  }}
                  placeholder="Valor"
                />
              </div>
            ))}
          </div>
          <button
            className="link-btn"
            onClick={() => onChange({ items: [...section.items, { label: 'Nueva métrica', value: '0' }] })}
          >
            + Añadir métrica
          </button>
        </>
      )}

      {section.type === 'quote' && (
        <>
          <textarea rows={4} value={section.quote || ''} onChange={(e) => onChange({ quote: e.target.value })} />
          <label className="inline-field">
            <span>Cita</span>
            <input value={section.cite || ''} onChange={(e) => onChange({ cite: e.target.value })} />
          </label>
        </>
      )}

      {section.type === 'image' && (
        <>
          <label className="inline-field">
            <span>Búsqueda</span>
            <input value={section.imageQuery || ''} onChange={(e) => onChange({ imageQuery: e.target.value })} />
          </label>
          <label className="inline-field">
            <span>URL</span>
            <input value={section.imageUrl || ''} onChange={(e) => onChange({ imageUrl: e.target.value })} />
          </label>
          <label className="inline-field">
            <span>Caption</span>
            <input value={section.caption || ''} onChange={(e) => onChange({ caption: e.target.value })} />
          </label>
          <label className="inline-field">
            <span>Alt</span>
            <input value={section.alt || ''} onChange={(e) => onChange({ alt: e.target.value })} />
          </label>
          <div className="image-tools">
            <button className="ghost-mini" onClick={onAutoImage}>
              <Wand2 size={13} />
              Auto image
            </button>
            <label className="ghost-mini upload">
              <Upload size={13} />
              Cargar archivo
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUpload(file);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        </>
      )}

      {section.type === 'divider' && (
        <label className="inline-field">
          <span>Etiqueta</span>
          <input value={section.label || ''} onChange={(e) => onChange({ label: e.target.value })} />
        </label>
      )}
    </div>
  );
}

function DocumentPreview({
  documentState,
  theme,
  font,
  editMode,
  selectedSectionId,
  onSelectSection,
  onSectionChange,
  onMoveSection,
  onMoveSectionTo,
  onDuplicateSection,
  onRemoveSection,
  onDragStart,
  onDropSection,
  onAutoImage,
  onUploadImage
}) {
  const coverShared = {
    background: `linear-gradient(135deg, ${theme.accent} 0%, ${theme.accent2} 100%)`,
    fontFamily: font.heading
  };

  return (
    <div className="document">
      <section className={`cover cover-${documentState.coverMode}`} style={{ ...coverShared }}>
        <div className="cover-glow" />
        <div className="cover-content">
          <div className="cover-kicker">
            <span
              className={editMode ? 'preview-inline-edit' : ''}
              contentEditable={editMode}
              suppressContentEditableWarning
              onInput={(e) => onSectionChange('__doc__', { company: e.currentTarget.textContent?.trim() || '' })}
            >
              {documentState.company}
            </span>
            <span
              className={editMode ? 'preview-inline-edit' : ''}
              contentEditable={editMode}
              suppressContentEditableWarning
              onInput={(e) => onSectionChange('__doc__', { date: e.currentTarget.textContent?.trim() || '' })}
            >
              {documentState.date}
            </span>
          </div>
          <h1
            className={editMode ? 'preview-inline-edit preview-title' : 'preview-title'}
            contentEditable={editMode}
            suppressContentEditableWarning
            onInput={(e) => onSectionChange('__doc__', { title: e.currentTarget.textContent?.trim() || '' })}
          >
            {documentState.title}
          </h1>
          <p
            className={editMode ? 'preview-inline-edit preview-subtitle' : 'preview-subtitle'}
            contentEditable={editMode}
            suppressContentEditableWarning
            onInput={(e) => onSectionChange('__doc__', { subtitle: e.currentTarget.textContent?.trim() || '' })}
          >
            {documentState.subtitle}
          </p>
          <div className="cover-meta">
            <div>
              <strong>Autor</strong>
              <span
                className={editMode ? 'preview-inline-edit' : ''}
                contentEditable={editMode}
                suppressContentEditableWarning
                onInput={(e) => onSectionChange('__doc__', { author: e.currentTarget.textContent?.trim() || '' })}
              >
                {documentState.author}
              </span>
            </div>
            <div>
              <strong>Tema</strong>
              <span>{theme.label}</span>
            </div>
            <div>
              <strong>Fuente</strong>
              <span>{font.heading.replace(/"/g, '')}</span>
            </div>
          </div>
        </div>
        {documentState.coverMode !== 'minimal' && <div className="cover-ornament" />}
      </section>

      <section className="summary-block">
        <p className="summary-label">Overview</p>
        <p
          className={editMode ? 'preview-inline-edit preview-summary' : 'preview-summary'}
          contentEditable={editMode}
          suppressContentEditableWarning
          onInput={(e) => onSectionChange('__doc__', { summary: e.currentTarget.textContent?.trim() || '' })}
        >
          {documentState.summary}
        </p>
      </section>

      <div className="body-stack">
        {documentState.sections.map((section, index) => (
          <PreviewSection
            key={section.id}
            section={section}
            index={index}
            total={documentState.sections.length}
            theme={theme}
            editMode={editMode}
            selected={selectedSectionId === section.id}
            onSelect={() => onSelectSection(section.id)}
            onChange={(patch) => onSectionChange(section.id, patch)}
            onMoveUp={() => onMoveSection(section.id, -1)}
            onMoveDown={() => onMoveSection(section.id, 1)}
            onMoveTo={(targetIndex) => onMoveSectionTo(section.id, targetIndex)}
            onDuplicate={() => onDuplicateSection(section.id)}
            onRemove={() => onRemoveSection(section.id)}
            onDragStart={onDragStart}
            onDropSection={onDropSection}
            onAutoImage={() => onAutoImage(section.id)}
            onUploadImage={(file) => onUploadImage(section.id, file)}
          />
        ))}
      </div>

      <footer className="document-footer">
        <span>{documentState.title}</span>
        <span>PDFsF · {documentState.pageSize}</span>
      </footer>
    </div>
  );
}

function PreviewSection({
  section,
  index,
  total,
  theme,
  editMode,
  selected,
  onSelect,
  onChange,
  onMoveUp,
  onMoveDown,
  onMoveTo,
  onDuplicate,
  onRemove,
  onDragStart,
  onDropSection,
  onAutoImage,
  onUploadImage
}) {
  function editableText(value, patch) {
    return (
      <div
        className="preview-inline-edit preview-block-edit"
        contentEditable={editMode}
        suppressContentEditableWarning
        onInput={(e) => patch(e.currentTarget.textContent?.trim() || '')}
      >
        {value}
      </div>
    );
  }

  function handleDrop(e) {
    e.preventDefault();
    onDropSection(section.id, index);
  }

  return (
    <section
      className={`preview-section preview-${section.type} tone-${section.tone || 'default'} ${selected ? 'is-selected' : ''}`}
      data-preview-section-id={section.id}
      draggable={editMode}
      onDragStart={() => onDragStart(section.id)}
      onDragOver={(e) => editMode && e.preventDefault()}
      onDrop={handleDrop}
      onClick={onSelect}
    >
      <div className="section-heading">
        <span className="bar" style={{ background: `linear-gradient(180deg, ${theme.accent}, ${theme.accent2})` }} />
        <h3
          className={editMode ? 'preview-inline-edit preview-section-title' : 'preview-section-title'}
          contentEditable={editMode}
          suppressContentEditableWarning
          onInput={(e) => onChange({ title: e.currentTarget.textContent?.trim() || '' })}
        >
          {section.title}
        </h3>
        {editMode && (
          <div className="preview-section-actions">
            <button onClick={(e) => { e.stopPropagation(); onMoveUp(); }} disabled={index === 0}>
              <ArrowUp size={13} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onMoveDown(); }} disabled={index === total - 1}>
              <ArrowDown size={13} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onDuplicate(); }}>
              <Copy size={13} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onRemove(); }} className="danger">
              <Trash2 size={13} />
            </button>
          </div>
        )}
      </div>

      {section.type === 'text' && (
        <p
          className={`text-block align-${section.alignment || 'left'} emphasis-${section.emphasis || 'none'} ${editMode ? 'preview-block-edit' : ''}`}
          contentEditable={editMode}
          suppressContentEditableWarning
          onInput={(e) => onChange({ content: e.currentTarget.textContent || '' })}
        >
          {section.content}
        </p>
      )}

      {section.type === 'list' && (
        <div className="preview-list-wrap">
          <ol className={`list-block ${section.ordered ? 'ordered' : 'bullets'}`}>
            {(section.items || []).map((item, itemIndex) => (
              <li
                key={itemIndex}
                className={editMode ? 'preview-block-edit preview-list-item' : ''}
                contentEditable={editMode}
                suppressContentEditableWarning
                onInput={(e) => {
                  const next = [...section.items];
                  next[itemIndex] = e.currentTarget.textContent || '';
                  onChange({ items: next });
                }}
              >
                {item}
              </li>
            ))}
          </ol>
          {editMode && (
            <button className="preview-inline-action" onClick={(e) => { e.stopPropagation(); onChange({ items: [...section.items, 'Nuevo punto'] }); }}>
              + punto
            </button>
          )}
        </div>
      )}

      {section.type === 'grid' && (
        <div className="grid-block" style={{ gridTemplateColumns: `repeat(${section.columns ?? 2}, minmax(0, 1fr))` }}>
          {(section.items || []).map((item, itemIndex) => (
            <div key={itemIndex} className="grid-item">
              <span
                className={editMode ? 'preview-block-edit preview-grid-label' : ''}
                contentEditable={editMode}
                suppressContentEditableWarning
                onInput={(e) => {
                  const next = [...section.items];
                  next[itemIndex] = { ...next[itemIndex], label: e.currentTarget.textContent || '' };
                  onChange({ items: next });
                }}
              >
                {item.label}
              </span>
              <strong
                className={editMode ? 'preview-block-edit preview-grid-value' : ''}
                contentEditable={editMode}
                suppressContentEditableWarning
                onInput={(e) => {
                  const next = [...section.items];
                  next[itemIndex] = { ...next[itemIndex], value: e.currentTarget.textContent || '' };
                  onChange({ items: next });
                }}
              >
                {item.value}
              </strong>
            </div>
          ))}
        </div>
      )}

      {section.type === 'stats' && (
        <div className="stats-block">
          {(section.items || []).map((item, itemIndex) => (
            <div key={itemIndex} className="stat-card">
              <span
                className={editMode ? 'preview-block-edit preview-grid-label' : ''}
                contentEditable={editMode}
                suppressContentEditableWarning
                onInput={(e) => {
                  const next = [...section.items];
                  next[itemIndex] = { ...next[itemIndex], label: e.currentTarget.textContent || '' };
                  onChange({ items: next });
                }}
              >
                {item.label}
              </span>
              <strong
                className={editMode ? 'preview-block-edit preview-grid-value' : ''}
                contentEditable={editMode}
                suppressContentEditableWarning
                onInput={(e) => {
                  const next = [...section.items];
                  next[itemIndex] = { ...next[itemIndex], value: e.currentTarget.textContent || '' };
                  onChange({ items: next });
                }}
              >
                {item.value}
              </strong>
            </div>
          ))}
        </div>
      )}

      {section.type === 'quote' && (
        <figure className={`quote-block tone-${section.tone || 'default'}`}>
          <blockquote
            className={editMode ? 'preview-block-edit' : ''}
            contentEditable={editMode}
            suppressContentEditableWarning
            onInput={(e) => onChange({ quote: e.currentTarget.textContent || '' })}
          >
            {section.quote}
          </blockquote>
          <figcaption
            className={editMode ? 'preview-block-edit' : ''}
            contentEditable={editMode}
            suppressContentEditableWarning
            onInput={(e) => onChange({ cite: e.currentTarget.textContent || '' })}
          >
            {section.cite}
          </figcaption>
        </figure>
      )}

      {section.type === 'image' && (
        <figure className="image-block">
          <div className={`image-frame fit-${section.fit || 'cover'}`}>
            <img src={section.imageUrl || fallbackImage(section.imageQuery || section.title)} alt={section.alt || section.title} />
          </div>
          <figcaption className="image-caption-row">
            <span
              className={editMode ? 'preview-block-edit' : ''}
              contentEditable={editMode}
              suppressContentEditableWarning
              onInput={(e) => onChange({ caption: e.currentTarget.textContent || '' })}
            >
              {section.caption}
            </span>
            <span className="badge">{section.badge || 'Auto'}</span>
          </figcaption>
          {editMode && selected && (
            <div className="image-inline-controls">
              <button className="ghost-mini" onClick={(e) => { e.stopPropagation(); onAutoImage(); }}>
                <Wand2 size={13} />
                Auto
              </button>
              <label className="ghost-mini upload">
                <Upload size={13} />
                Archivo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onUploadImage(file);
                    e.target.value = '';
                  }}
                />
              </label>
              <input
                className="preview-url-input"
                value={section.imageUrl || ''}
                onChange={(e) => onChange({ imageUrl: e.target.value })}
                placeholder="URL de imagen"
              />
            </div>
          )}
        </figure>
      )}

      {section.type === 'divider' && (
        <div className="divider-block">
          <span
            className={editMode ? 'preview-block-edit' : ''}
            contentEditable={editMode}
            suppressContentEditableWarning
            onInput={(e) => onChange({ label: e.currentTarget.textContent || '' })}
          >
            {section.label}
          </span>
        </div>
      )}
    </section>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
