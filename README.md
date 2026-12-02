# PDF Tools

A small collection of independent browser-based tools for creating and styling documents. Each app lives in its own directory and keeps its own dependencies and development workflow.

## Apps

| App | What it does | Directory |
| --- | --- | --- |
| **Fpdfs / EduDraft Pro** | Document editor with configurable themes, covers, and HTML import. | `apps/fpdfs/` |
| **pdfF** | Visual PDF editor with document presets, themes, and HTML/XML import. | `apps/pdfF/` |
| **EduPdfCraft** | Component-based technical and academic document editor with PDF export. | `apps/edu-pdf-craft/` |

These are separate experiments, not one unified application. Each app has its own README and `package.json`.

## Run an app

Choose an app and follow its README. Most use the usual Vite workflow:

```bash
cd apps/edu-pdf-craft
npm install
npm run dev
```

Check the selected app's `package.json` for the available scripts. Dependencies are intentionally not shared between apps.

## Project status

The apps are prototypes at different stages. Features, export behavior, and installation steps can differ. Check each app's README and source before relying on it.

## History and licensing

This repository combines the histories of the three original repositories. Their prior commits remain in the Git history. The original repositories link here and are archived.

The source repositories did not declare a license. This repository therefore does not grant reuse rights; check with the author before redistributing or adapting the code.

## En español

Colección de herramientas web independientes para crear y dar estilo a documentos. Cada aplicación conserva su propia carpeta, dependencias y forma de ejecución.

Son prototipos en etapas distintas, no una sola aplicación. Consulta el README de cada herramienta para conocer sus funciones y estado. Los repositorios originales se archivan aquí y sus historiales permanecen en Git. Ninguno declaró una licencia, así que este repositorio no concede derechos de reutilización. Los repositorios originales enlazarán a este monorepo como nuevo punto de referencia.
