import { Section } from '../types';
import { v4 as uuidv4 } from 'uuid';

/**
 * Parse HTML string and convert to FWP Section array
 */
export const parseHTML = (htmlString: string): Section[] => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const sections: Section[] = [];

    const processNode = (node: Element): Section | null => {
        const tagName = node.tagName.toLowerCase();
        const id = uuidv4();

        // Headers (h1-h6)
        if (/^h[1-6]$/.test(tagName)) {
            const level = parseInt(tagName[1]) as 1 | 2 | 3 | 4 | 5 | 6;
            return {
                id,
                content: {
                    type: 'text',
                    content: node.textContent || '',
                    level,
                },
            };
        }

        // Paragraph
        if (tagName === 'p') {
            return {
                id,
                content: {
                    type: 'text',
                    content: node.innerHTML,
                },
            };
        }

        // Lists
        if (tagName === 'ul' || tagName === 'ol') {
            const items = Array.from(node.querySelectorAll(':scope > li'))
                .map(li => li.textContent || '');
            return {
                id,
                content: {
                    type: 'list',
                    items,
                    ordered: tagName === 'ol',
                },
            };
        }

        // Table
        if (tagName === 'table') {
            const headers = Array.from(node.querySelectorAll('th'))
                .map(th => th.textContent || '');
            const rows = Array.from(node.querySelectorAll('tbody tr, tr:not(:has(th))'))
                .map(tr =>
                    Array.from(tr.querySelectorAll('td'))
                        .map(td => td.textContent || '')
                );

            // If no headers found, use first row as headers
            if (headers.length === 0 && rows.length > 0) {
                const firstRow = rows.shift()!;
                return {
                    id,
                    content: {
                        type: 'table',
                        headers: firstRow,
                        rows,
                    },
                };
            }

            return {
                id,
                content: {
                    type: 'table',
                    headers,
                    rows,
                },
            };
        }

        // Image
        if (tagName === 'img') {
            return {
                id,
                content: {
                    type: 'image',
                    url: node.getAttribute('src') || '',
                    alt: node.getAttribute('alt') || '',
                    width: node.hasAttribute('width') ? parseInt(node.getAttribute('width')!) : undefined,
                    height: node.hasAttribute('height') ? parseInt(node.getAttribute('height')!) : undefined,
                },
            };
        }

        // Div/Section/Article - treat as container
        if (['div', 'section', 'article'].includes(tagName)) {
            const children: Section[] = [];
            Array.from(node.children).forEach(child => {
                const section = processNode(child);
                if (section) children.push(section);
            });

            if (children.length > 0) {
                const title = node.querySelector(':scope > h1, :scope > h2, :scope > h3');
                return {
                    id,
                    content: {
                        type: 'container',
                        showTitle: !!title,
                        showText: false,
                        title: title?.textContent || 'Contenedor',
                        children: title ? children.filter(c => c.id !== children[0]?.id) : children,
                    },
                };
            }
        }

        return null;
    };

    // Process body children
    Array.from(doc.body.children).forEach(child => {
        const section = processNode(child);
        if (section) sections.push(section);
    });

    // If body has only text content with no elements, treat as paragraph
    if (sections.length === 0 && doc.body.textContent?.trim()) {
        sections.push({
            id: uuidv4(),
            content: {
                type: 'text',
                content: doc.body.innerHTML,
            },
        });
    }

    return sections;
};

/**
 * Parse HTML for cover page
 */
export const parseCoverHTML = (htmlString: string): string => {
    // Just sanitize and return the HTML for cover
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    return doc.body.innerHTML;
};
