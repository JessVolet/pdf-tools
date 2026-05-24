# PDFsF

Editor visual para crear PDFs rápido con portadas, temas, paletas y estructura modular.

## Estructuras incluidas

La app trae varios presets listos para usar:
- **Cloud audit**: informe técnico con portada completa.
- **Brand deck**: presentación visual con portada dividida.
- **Executive brief**: resumen corto para decisiones rápidas.
- **Product roadmap**: plan de entregas con hitos, métricas e imagen.
- **Research dossier**: dossier compacto con hipótesis y hallazgos.

## Portadas disponibles

- `full`: portada editorial inmersiva
- `split`: hero con bloque lateral
- `compact`: encabezado eficiente
- `minimal`: portada sobria y tipográfica

## Importar contenido desde HTML

Puedes arrastrar o seleccionar un archivo `.html`, `.htm` o `.xhtml`.

Soporta:
- `<title>` y `<meta name="description">`
- `<meta name="author">` y `<meta name="company">`
- bloques marcados con `data-pdfsf-section`
- imágenes, listas, figuras y texto libre

### Bloque recomendado

```html
<section data-pdfsf-section data-pdfsf-type="text" data-pdfsf-title="Resumen">
  <p>Texto del informe...</p>
</section>

<section data-pdfsf-section data-pdfsf-type="image" data-pdfsf-title="Arquitectura">
  <img src="https://example.com/diagram.png" alt="Diagrama" />
  <figcaption>Topología general</figcaption>
</section>
```

## Importar contenido desde XML

Puedes importar un archivo `.xml` con esta forma base:

```xml
<document title="Informe" subtitle="Estado general" author="Equipo" company="Laboratorio" theme="aurora" palette="sunset" cover="full">
  <section type="text" title="Resumen">
    <content>Texto del informe...</content>
  </section>

  <section type="list" title="Puntos clave">
    <item>Uno</item>
    <item>Dos</item>
  </section>

  <section type="image" title="Figura">
    <img src="https://example.com/diagram.png" alt="Diagrama" />
    <caption>Vista general</caption>
  </section>
</document>
```

## Importar bibliotecas JSON

El archivo `.json` puede traer temas, estructuras, portadas y paletas.

```json
{
  "themes": [
    {
      "id": "midnight",
      "label": "Midnight",
      "paper": "#f8fafc",
      "canvas": "#050816",
      "ui": "#0f172a",
      "accent": "#7c3aed"
    }
  ],
  "palettes": [
    {
      "id": "sunrise",
      "label": "Sunrise",
      "accent": "#f97316"
    }
  ],
  "covers": [
    {
      "id": "split-pro",
      "label": "Split Pro",
      "description": "Portada editorial con bloque lateral",
      "coverMode": "split"
    }
  ],
  "structures": [
    {
      "id": "report-basic",
      "label": "Report Basic",
      "themeId": "midnight",
      "paletteId": "sunrise",
      "coverMode": "compact",
      "title": "Informe base",
      "subtitle": "Resumen técnico",
      "author": "Equipo",
      "company": "Laboratorio",
      "sections": [
        {
          "type": "text",
          "title": "Introducción",
          "content": "Texto inicial"
        }
      ]
    }
  ]
}
```

Cada estructura puede definir:
- `themeId`, `paletteId` y `coverMode`
- metadatos del documento (`title`, `subtitle`, `author`, `company`, `date`)
- cualquier combinación de secciones (`text`, `list`, `grid`, `stats`, `quote`, `image`, `divider`)

## Accent automático

Al cambiar el color `accent`, la app calcula automáticamente tonos derivados:
- fuerte
- profundo
- suave
- tenue
- borde
- contraste

Esto actualiza la UI y la previsualización sin editar cada color manualmente.
