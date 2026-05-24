import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Copy,
  Download,
  Eye,
  FileImage,
  FileText,
  Hash,
  Image as ImageIcon,
  Layers3,
  LayoutTemplate,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  SlidersHorizontal,
  SlidersVertical,
  Trash2,
  Type,
  Upload,
  Wand2
} from 'lucide-react';
import './styles.css';

const STORAGE_KEY = 'pdfsf-builder-state-v1';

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

const TEMPLATES = [
  {
    id: 'cloud-audit',
    label: 'Cloud audit',
    themeId: 'aurora',
    fontId: 'product',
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
    fontId: 'editorial',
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

function getFont(id) {
  return FONT_PAIRS.find((font) => font.id === id) ?? FONT_PAIRS[0];
}

function getTemplate(id) {
  return TEMPLATES.find((template) => template.id === id) ?? TEMPLATES[0];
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
  const template = TEMPLATES[0];
  return {
    templateId: template.id,
    themeId: template.themeId,
    fontId: template.fontId,
    coverMode: template.coverMode,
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

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialDocument();
    const parsed = JSON.parse(raw);
    return {
      ...createInitialDocument(),
      ...parsed,
      sections: Array.isArray(parsed.sections)
        ? parsed.sections.map((section) =>
            section.type === 'image' && !section.imageUrl
              ? { ...section, imageUrl: fallbackImage(section.imageQuery || section.title) }
              : section
          )
        : createInitialDocument().sections
    };
  } catch {
    return createInitialDocument();
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function autoImageFor(section, doc) {
  const query = normalize([section.title, section.caption, section.imageQuery, doc.title, doc.subtitle].filter(Boolean).join(' '));
  const match = IMAGE_LIBRARY.find((asset) => asset.keywords.some((keyword) => query.includes(keyword)));
  return match?.url ?? fallbackImage(query);
}

function addSpacer(value) {
  return clamp(value, 0.6, 2.4);
}

function App() {
  const [documentState, setDocumentState] = useState(loadState);
  const [previewMode, setPreviewMode] = useState('live');
  useEffect(() => {
    saveState(documentState);
  }, [documentState]);

  const theme = getTheme(documentState.themeId);
  const font = getFont(documentState.fontId);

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
    '--accent': theme.accent,
    '--accent-2': theme.accent2,
    '--paper': theme.paper,
    '--canvas': theme.canvas,
    '--ui': theme.ui,
    '--heading-font': font.heading,
    '--body-font': font.body
  };

  function updateDocument(patch) {
    setDocumentState((current) => ({ ...current, ...patch }));
  }

  function updateSection(sectionId, patch) {
    setDocumentState((current) => ({
      ...current,
      sections: current.sections.map((section) => (section.id === sectionId ? { ...section, ...patch } : section))
    }));
  }

  function addSection(type) {
    setDocumentState((current) => ({
      ...current,
      sections: [...current.sections, createSection(type)]
    }));
  }

  function removeSection(sectionId) {
    setDocumentState((current) => ({
      ...current,
      sections: current.sections.filter((section) => section.id !== sectionId)
    }));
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

  function applyTemplate(templateId) {
    const template = getTemplate(templateId);
    setDocumentState({
      templateId: template.id,
      themeId: template.themeId,
      fontId: template.fontId,
      coverMode: template.coverMode,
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

  function resetToDefault() {
    setDocumentState(createInitialDocument());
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

  return (
    <div className="builder-shell" style={previewVars}>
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
              {TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  className={`chip ${documentState.templateId === template.id ? 'chip-active' : ''}`}
                  onClick={() => applyTemplate(template.id)}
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
              {COVER_MODES.map((mode) => (
                <button
                  key={mode.id}
                  className={`choice-card ${documentState.coverMode === mode.id ? 'choice-card-active' : ''}`}
                  onClick={() => updateDocument({ coverMode: mode.id })}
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
                  {THEMES.map((item) => (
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
            <label className="field">
              <span>Fecha</span>
              <input value={documentState.date} onChange={(e) => updateDocument({ date: e.target.value })} />
            </label>
          </ControlGroup>

          <ControlGroup title="Estructura del documento" icon={<Layers3 size={16} />}>
            <div className="section-actions">
              <ActionButton label="Texto" icon={<Type size={15} />} onClick={() => addSection('text')} />
              <ActionButton label="Lista" icon={<Hash size={15} />} onClick={() => addSection('list')} />
              <ActionButton label="Grid" icon={<SlidersHorizontal size={15} />} onClick={() => addSection('grid')} />
              <ActionButton label="Stats" icon={<SlidersVertical size={15} />} onClick={() => addSection('stats')} />
              <ActionButton label="Cita" icon={<BookOpen size={15} />} onClick={() => addSection('quote')} />
              <ActionButton label="Imagen" icon={<FileImage size={15} />} onClick={() => addSection('image')} />
              <ActionButton label="Divider" icon={<ChevronRight size={15} />} onClick={() => addSection('divider')} />
            </div>
            <div className="section-list">
              {documentState.sections.map((section, index) => (
                <SectionEditor
                  key={section.id}
                  section={section}
                  index={index}
                  total={documentState.sections.length}
                  onChange={(patch) => updateSection(section.id, patch)}
                  onRemove={() => removeSection(section.id)}
                  onDuplicate={() => duplicateSection(section.id)}
                  onMove={(direction) => moveSection(section.id, direction)}
                  onAutoImage={() => autoFillImage(section.id)}
                  onUpload={(file) => handleImageUpload(section.id, file)}
                />
              ))}
            </div>
          </ControlGroup>

          <div className="footer-actions">
            <button className="primary-btn" onClick={triggerExport}>
              <Download size={16} />
              Exportar PDF
            </button>
            <button className="ghost-btn" onClick={resetToDefault}>
              <RotateCcw size={16} />
              Reiniciar
            </button>
          </div>
        </div>
      </aside>

      <main className="preview-panel">
        <header className="preview-toolbar">
          <div>
            <p className="eyebrow">Vista previa</p>
            <h2>{documentState.title}</h2>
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
        </header>

        <div className={`canvas-shell ${previewMode}`}>
          <article className="paper" data-cover={documentState.coverMode}>
            <DocumentPreview documentState={documentState} theme={theme} font={font} />
          </article>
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

function DocumentPreview({ documentState, theme, font }) {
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
            <span>{documentState.company}</span>
            <span>{documentState.date}</span>
          </div>
          <h1>{documentState.title}</h1>
          <p>{documentState.subtitle}</p>
          <div className="cover-meta">
            <div>
              <strong>Autor</strong>
              <span>{documentState.author}</span>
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
        <p>{documentState.summary}</p>
      </section>

      <div className="body-stack">
        {documentState.sections.map((section) => (
          <PreviewSection key={section.id} section={section} theme={theme} />
        ))}
      </div>

      <footer className="document-footer">
        <span>{documentState.title}</span>
        <span>PDFsF · {documentState.pageSize}</span>
      </footer>
    </div>
  );
}

function PreviewSection({ section, theme }) {
  return (
    <section className={`preview-section preview-${section.type} tone-${section.tone || 'default'}`}>
      <div className="section-heading">
        <span className="bar" style={{ background: `linear-gradient(180deg, ${theme.accent}, ${theme.accent2})` }} />
        <h3>{section.title}</h3>
      </div>

      {section.type === 'text' && (
        <p className={`text-block align-${section.alignment || 'left'} emphasis-${section.emphasis || 'none'}`}>{section.content}</p>
      )}

      {section.type === 'list' && (
        <ol className={`list-block ${section.ordered ? 'ordered' : 'bullets'}`}>
          {(section.items || []).map((item, itemIndex) => (
            <li key={itemIndex}>{item}</li>
          ))}
        </ol>
      )}

      {section.type === 'grid' && (
        <div className="grid-block" style={{ gridTemplateColumns: `repeat(${section.columns ?? 2}, minmax(0, 1fr))` }}>
          {(section.items || []).map((item, itemIndex) => (
            <div key={itemIndex} className="grid-item">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      )}

      {section.type === 'stats' && (
        <div className="stats-block">
          {(section.items || []).map((item, itemIndex) => (
            <div key={itemIndex} className="stat-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      )}

      {section.type === 'quote' && (
        <figure className={`quote-block tone-${section.tone || 'default'}`}>
          <blockquote>{section.quote}</blockquote>
          <figcaption>{section.cite}</figcaption>
        </figure>
      )}

      {section.type === 'image' && (
        <figure className="image-block">
          <div className={`image-frame fit-${section.fit || 'cover'}`}>
            <img src={section.imageUrl || fallbackImage(section.imageQuery || section.title)} alt={section.alt || section.title} />
          </div>
          <figcaption>
            <span>{section.caption}</span>
            <span className="badge">{section.badge || 'Auto'}</span>
          </figcaption>
        </figure>
      )}

      {section.type === 'divider' && (
        <div className="divider-block">
          <span>{section.label}</span>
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
