import React from 'react';
import { Container, Section } from '../../types';
import { useDocumentStore } from '../../store/documentStore';
import { SectionRenderer } from './SectionRenderer';
import { ChevronDown, ChevronRight, Eye, EyeOff } from 'lucide-react';

interface Props {
    id: string;
    component: Container;
}

export const ContainerRenderer: React.FC<Props> = ({ id, component }) => {
    const updateSection = useDocumentStore(s => s.updateSection);
    const [isCollapsed, setIsCollapsed] = React.useState(false);

    const toggleTitle = () => {
        updateSection(id, { showTitle: !component.showTitle });
    };

    const toggleText = () => {
        updateSection(id, { showText: !component.showText });
    };

    const handleTitleChange = (e: React.FormEvent<HTMLElement>) => {
        updateSection(id, { title: e.currentTarget.textContent || '' });
    };

    const handleTextChange = (e: React.FormEvent<HTMLElement>) => {
        updateSection(id, { text: e.currentTarget.textContent || '' });
    };

    return (
        <div className="container-section relative group">
            {/* Container controls */}
            <div className="absolute -top-3 -right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity" data-no-print>
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1 bg-white rounded shadow-sm hover:bg-gray-50"
                    title={isCollapsed ? 'Expandir' : 'Colapsar'}
                >
                    {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
                </button>
                <button
                    onClick={toggleTitle}
                    className={`p-1 rounded shadow-sm ${component.showTitle ? 'bg-fwp-100 text-fwp-700' : 'bg-white'}`}
                    title={component.showTitle ? 'Ocultar título' : 'Mostrar título'}
                >
                    {component.showTitle ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
            </div>

            {/* Container header */}
            {component.showTitle && (
                <h3
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={handleTitleChange}
                    className="container-title outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-1 -mx-1"
                >
                    {component.title || 'Título del contenedor'}
                </h3>
            )}

            {component.showText && (
                <p
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={handleTextChange}
                    className="container-text outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-1 -mx-1"
                >
                    {component.text || 'Descripción del contenedor'}
                </p>
            )}

            {/* Container children */}
            {!isCollapsed && (
                <div className="space-y-4 mt-4">
                    {component.children.map((child) => (
                        <SectionRenderer key={child.id} section={child} parentId={id} />
                    ))}
                    {component.children.length === 0 && (
                        <div className="text-center py-6 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-lg">
                            Arrastra componentes aquí
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
