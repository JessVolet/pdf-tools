import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { Section, SectionContent, DocumentState, CoverConfig, Container } from '../types';

interface DocumentStore extends DocumentState {
    // Section CRUD
    addSection: (content: SectionContent, parentId?: string) => void;
    updateSection: (id: string, content: Partial<SectionContent>) => void;
    deleteSection: (id: string) => void;
    moveSection: (fromIndex: number, toIndex: number, parentId?: string) => void;

    // Container operations
    moveToContainer: (sectionId: string, containerId: string) => void;
    moveOutOfContainer: (sectionId: string, containerId: string) => void;

    // Document operations
    setTitle: (title: string) => void;
    setCustomCSS: (css: string) => void;
    setActivePreset: (presetId: string) => void;
    setCover: (cover: Partial<CoverConfig>) => void;
    setShowCover: (show: boolean) => void;

    // Import/Reset
    importSections: (sections: Section[]) => void;
    resetDocument: () => void;
}

const initialCover: CoverConfig = {
    type: 'default',
    title: 'Documento sin título',
    subtitle: 'Subtítulo del documento',
    author: 'Autor',
    date: new Date().toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }),
};

const initialState: DocumentState = {
    title: 'Mi Documento',
    sections: [],
    customCSS: '',
    activePresetId: 'modern',
    cover: initialCover,
    showCover: true,
};

// Helper to find section in nested structure
const findSectionIndex = (sections: Section[], id: string): number => {
    return sections.findIndex(s => s.id === id);
};

// Helper to find and update section recursively
const updateSectionRecursive = (
    sections: Section[],
    id: string,
    updateFn: (section: Section) => Section
): Section[] => {
    return sections.map(section => {
        if (section.id === id) {
            return updateFn(section);
        }
        if (section.content.type === 'container') {
            const container = section.content as Container;
            return {
                ...section,
                content: {
                    ...container,
                    children: updateSectionRecursive(container.children, id, updateFn),
                },
            };
        }
        return section;
    });
};

// Helper to delete section recursively
const deleteSectionRecursive = (sections: Section[], id: string): Section[] => {
    return sections.filter(section => {
        if (section.id === id) return false;
        if (section.content.type === 'container') {
            const container = section.content as Container;
            return {
                ...section,
                content: {
                    ...container,
                    children: deleteSectionRecursive(container.children, id),
                },
            };
        }
        return true;
    }).map(section => {
        if (section.content.type === 'container') {
            const container = section.content as Container;
            return {
                ...section,
                content: {
                    ...container,
                    children: deleteSectionRecursive(container.children, id),
                },
            };
        }
        return section;
    });
};

// Helper to find a section by ID (returns section and parent)
const findSection = (
    sections: Section[],
    id: string
): Section | null => {
    for (const section of sections) {
        if (section.id === id) return section;
        if (section.content.type === 'container') {
            const found = findSection((section.content as Container).children, id);
            if (found) return found;
        }
    }
    return null;
};

export const useDocumentStore = create<DocumentStore>()(
    persist(
        (set, get) => ({
            ...initialState,

            addSection: (content, parentId) => {
                const newSection: Section = {
                    id: uuidv4(),
                    content,
                };

                set(state => {
                    if (parentId) {
                        // Add to container
                        return {
                            sections: updateSectionRecursive(state.sections, parentId, section => {
                                if (section.content.type === 'container') {
                                    return {
                                        ...section,
                                        content: {
                                            ...section.content,
                                            children: [...(section.content as Container).children, newSection],
                                        },
                                    };
                                }
                                return section;
                            }),
                        };
                    }
                    return { sections: [...state.sections, newSection] };
                });
            },

            updateSection: (id, contentUpdate) => {
                set(state => ({
                    sections: updateSectionRecursive(state.sections, id, section => ({
                        ...section,
                        content: { ...section.content, ...contentUpdate } as SectionContent,
                    })),
                }));
            },

            deleteSection: (id) => {
                set(state => ({
                    sections: deleteSectionRecursive(state.sections, id),
                }));
            },

            moveSection: (fromIndex, toIndex, parentId) => {
                set(state => {
                    if (parentId) {
                        return {
                            sections: updateSectionRecursive(state.sections, parentId, section => {
                                if (section.content.type === 'container') {
                                    const children = [...(section.content as Container).children];
                                    const [moved] = children.splice(fromIndex, 1);
                                    children.splice(toIndex, 0, moved);
                                    return {
                                        ...section,
                                        content: { ...section.content, children },
                                    };
                                }
                                return section;
                            }),
                        };
                    }
                    const sections = [...state.sections];
                    const [moved] = sections.splice(fromIndex, 1);
                    sections.splice(toIndex, 0, moved);
                    return { sections };
                });
            },

            moveToContainer: (sectionId, containerId) => {
                const section = findSection(get().sections, sectionId);
                if (!section) return;

                set(state => {
                    // First remove from current location
                    let sections = deleteSectionRecursive(state.sections, sectionId);
                    // Then add to container
                    sections = updateSectionRecursive(sections, containerId, container => {
                        if (container.content.type === 'container') {
                            return {
                                ...container,
                                content: {
                                    ...container.content,
                                    children: [...(container.content as Container).children, section],
                                },
                            };
                        }
                        return container;
                    });
                    return { sections };
                });
            },

            moveOutOfContainer: (sectionId, containerId) => {
                const section = findSection(get().sections, sectionId);
                if (!section) return;

                set(state => {
                    // Find container index
                    const containerIndex = findSectionIndex(state.sections, containerId);
                    // Remove from container
                    let sections = updateSectionRecursive(state.sections, containerId, container => {
                        if (container.content.type === 'container') {
                            return {
                                ...container,
                                content: {
                                    ...container.content,
                                    children: (container.content as Container).children.filter(c => c.id !== sectionId),
                                },
                            };
                        }
                        return container;
                    });
                    // Add after container
                    sections.splice(containerIndex + 1, 0, section);
                    return { sections };
                });
            },

            setTitle: (title) => set({ title }),
            setCustomCSS: (customCSS) => set({ customCSS }),
            setActivePreset: (activePresetId) => set({ activePresetId }),
            setCover: (cover) => set(state => ({ cover: { ...state.cover, ...cover } })),
            setShowCover: (showCover) => set({ showCover }),

            importSections: (sections) => set({ sections }),
            resetDocument: () => set(initialState),
        }),
        {
            name: 'fwp-document-storage',
        }
    )
);
