// Component Types
export type ComponentType = 'text' | 'list' | 'table' | 'image';

// Text Component
export interface TextComponent {
    type: 'text';
    content: string;
    level?: 1 | 2 | 3 | 4 | 5 | 6; // h1-h6 or undefined for paragraph
}

// List Component
export interface ListComponent {
    type: 'list';
    items: string[];
    ordered: boolean;
}

// Table Component
export interface TableComponent {
    type: 'table';
    headers: string[];
    rows: string[][];
}

// Image Component
export interface ImageComponent {
    type: 'image';
    url: string;
    alt: string;
    width?: number;
    height?: number;
}

// Container (can nest other sections)
export interface Container {
    type: 'container';
    showTitle: boolean;
    showText: boolean;
    title?: string;
    text?: string;
    children: Section[];
}

// Union type for all section types
export type SectionContent = TextComponent | ListComponent | TableComponent | ImageComponent | Container;

// Section with ID
export interface Section {
    id: string;
    content: SectionContent;
}

// Cover page configuration
export interface CoverConfig {
    type: 'default' | 'html';
    title: string;
    subtitle?: string;
    author?: string;
    date?: string;
    logoUrl?: string;
    htmlContent?: string;
}

// Style preset
export interface StylePreset {
    id: string;
    name: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        text: string;
        background: string;
    };
    fonts: {
        heading: string;
        body: string;
    };
    margins: {
        page: string;
        section: string;
    };
}

// Document state
export interface DocumentState {
    title: string;
    sections: Section[];
    customCSS: string;
    activePresetId: string;
    cover: CoverConfig;
    showCover: boolean;
}

// Export for external use
export type { Section as SectionType };
