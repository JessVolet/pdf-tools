import { StylePreset } from '../types';

export const presets: StylePreset[] = [
    {
        id: 'academic',
        name: 'Académico',
        colors: {
            primary: '#1e3a5f',
            secondary: '#2c5282',
            accent: '#c53030',
            text: '#1a202c',
            background: '#ffffff',
        },
        fonts: {
            heading: 'Merriweather, Georgia, serif',
            body: 'Georgia, serif',
        },
        margins: {
            page: '25mm',
            section: '1.5rem',
        },
    },
    {
        id: 'modern',
        name: 'Moderno',
        colors: {
            primary: '#667eea',
            secondary: '#764ba2',
            accent: '#f093fb',
            text: '#2d3748',
            background: '#ffffff',
        },
        fonts: {
            heading: 'Inter, system-ui, sans-serif',
            body: 'Inter, system-ui, sans-serif',
        },
        margins: {
            page: '20mm',
            section: '1.25rem',
        },
    },
    {
        id: 'minimal',
        name: 'Minimalista',
        colors: {
            primary: '#000000',
            secondary: '#4a5568',
            accent: '#3182ce',
            text: '#1a202c',
            background: '#ffffff',
        },
        fonts: {
            heading: 'Inter, system-ui, sans-serif',
            body: 'Inter, system-ui, sans-serif',
        },
        margins: {
            page: '30mm',
            section: '2rem',
        },
    },
    {
        id: 'corporate',
        name: 'Corporativo',
        colors: {
            primary: '#0d47a1',
            secondary: '#1976d2',
            accent: '#ff6f00',
            text: '#263238',
            background: '#ffffff',
        },
        fonts: {
            heading: 'Inter, Arial, sans-serif',
            body: 'Inter, Arial, sans-serif',
        },
        margins: {
            page: '20mm',
            section: '1rem',
        },
    },
    {
        id: 'creative',
        name: 'Creativo',
        colors: {
            primary: '#6b46c1',
            secondary: '#d53f8c',
            accent: '#38b2ac',
            text: '#2d3748',
            background: '#fffaf0',
        },
        fonts: {
            heading: 'Merriweather, Georgia, serif',
            body: 'Inter, system-ui, sans-serif',
        },
        margins: {
            page: '22mm',
            section: '1.5rem',
        },
    },
];

export const getPreset = (id: string): StylePreset => {
    return presets.find(p => p.id === id) || presets[0];
};

export const generatePresetCSS = (preset: StylePreset): string => {
    return `
/* Preset: ${preset.name} */
.canvas-page {
  padding: ${preset.margins.page};
  color: ${preset.colors.text};
  background: ${preset.colors.background};
}

.canvas-page h1, .canvas-page h2, .canvas-page h3,
.canvas-page h4, .canvas-page h5, .canvas-page h6 {
  font-family: ${preset.fonts.heading};
  color: ${preset.colors.primary};
}

.canvas-page h1 { font-size: 2.25rem; margin-bottom: 1.5rem; }
.canvas-page h2 { font-size: 1.75rem; margin-bottom: 1.25rem; }
.canvas-page h3 { font-size: 1.5rem; margin-bottom: 1rem; }
.canvas-page h4 { font-size: 1.25rem; margin-bottom: 0.875rem; }
.canvas-page h5 { font-size: 1.125rem; margin-bottom: 0.75rem; }
.canvas-page h6 { font-size: 1rem; margin-bottom: 0.625rem; }

.canvas-page p {
  font-family: ${preset.fonts.body};
  line-height: 1.75;
  margin-bottom: ${preset.margins.section};
}

.canvas-page ul, .canvas-page ol {
  font-family: ${preset.fonts.body};
  margin-left: 1.5rem;
  margin-bottom: ${preset.margins.section};
}

.canvas-page li {
  line-height: 1.75;
  margin-bottom: 0.5rem;
}

.canvas-page table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: ${preset.margins.section};
  font-family: ${preset.fonts.body};
}

.canvas-page th {
  background: ${preset.colors.primary};
  color: white;
  padding: 0.75rem;
  text-align: left;
  font-weight: 600;
}

.canvas-page td {
  padding: 0.75rem;
  border-bottom: 1px solid #e2e8f0;
}

.canvas-page tr:nth-child(even) td {
  background: #f7fafc;
}

.canvas-page img {
  max-width: 100%;
  height: auto;
  margin: 1rem 0;
  border-radius: 4px;
}

.canvas-page .container-section {
  background: linear-gradient(135deg, ${preset.colors.primary}08 0%, ${preset.colors.secondary}08 100%);
  border-left: 4px solid ${preset.colors.primary};
  padding: 1.5rem;
  margin-bottom: ${preset.margins.section};
  border-radius: 0 8px 8px 0;
}

.canvas-page .container-title {
  color: ${preset.colors.primary};
  font-family: ${preset.fonts.heading};
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.canvas-page .container-text {
  color: ${preset.colors.secondary};
  font-style: italic;
  margin-bottom: 1rem;
}
`.trim();
};
