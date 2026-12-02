import React, { useState } from 'react';
import { useDocumentStore } from '../../store/documentStore';
import { Section, Container } from '../../types';
import {
    ChevronDown,
    ChevronRight,
    Type,
    List,
    Table,
    ImageIcon,
    Box,
    Trash2,
    Plus,
    FileText,
} from 'lucide-react';

const TypeIcon: React.FC<{ type: string }> = ({ type }) => {
    const icons = {
        text: <Type size={14} />,
        list: <List size={14} />,
        table: <Table size={14} />,
        image: <ImageIcon size={14} />,
        container: <Box size={14} />,
    };
    return icons[type as keyof typeof icons] || <FileText size={14} />;
};

interface TreeItemProps {
    section: Section;
    depth: number;
}

const TreeItem: React.FC<TreeItemProps> = ({ section, depth }) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const deleteSection = useDocumentStore(s => s.deleteSection);

    const isContainer = section.content.type === 'container';
    const children = isContainer ? (section.content as Container).children : [];

    const getLabel = () => {
        switch (section.content.type) {
            case 'text':
                const text = section.content.content.replace(/<[^>]*>/g, '');
                return text.substring(0, 30) + (text.length > 30 ? '...' : '');
            case 'list':
                return `Lista (${section.content.items.length} elementos)`;
            case 'table':
                return `Tabla (${section.content.rows.length} filas)`;
            case 'image':
                return section.content.alt || 'Imagen';
            case 'container':
                return (section.content as Container).title || 'Contenedor';
            default:
                return 'Componente';
        }
    };

    return (
        <div className="select-none">
            <div
                className="flex items-center gap-1 py-1.5 px-2 rounded-md hover:bg-white/50 cursor-pointer group"
                style={{ paddingLeft: `${8 + depth * 16}px` }}
            >
                {isContainer ? (
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="p-0.5 hover:bg-white/50 rounded"
                    >
                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                ) : (
                    <span className="w-5" />
                )}

                <span className={`type-badge type-${section.content.type}`}>
                    <TypeIcon type={section.content.type} />
                </span>

                <span className="flex-1 text-sm text-gray-700 truncate">
                    {getLabel()}
                </span>

                <button
                    onClick={() => deleteSection(section.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-opacity"
                >
                    <Trash2 size={12} />
                </button>
            </div>

            {isContainer && isExpanded && (
                <div>
                    {children.map(child => (
                        <TreeItem key={child.id} section={child} depth={depth + 1} />
                    ))}
                    {children.length === 0 && (
                        <div
                            className="text-xs text-gray-400 italic py-1"
                            style={{ paddingLeft: `${24 + (depth + 1) * 16}px` }}
                        >
                            Sin elementos
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export const Inspector: React.FC = () => {
    const { sections, addSection } = useDocumentStore();
    const [showAddMenu, setShowAddMenu] = useState(false);

    const addComponents = [
        { type: 'text', label: 'Texto', icon: Type, defaults: { type: 'text' as const, content: 'Nuevo párrafo...', level: undefined } },
        { type: 'text-h1', label: 'Título H1', icon: Type, defaults: { type: 'text' as const, content: 'Título principal', level: 1 as const } },
        { type: 'text-h2', label: 'Título H2', icon: Type, defaults: { type: 'text' as const, content: 'Subtítulo', level: 2 as const } },
        { type: 'list', label: 'Lista', icon: List, defaults: { type: 'list' as const, items: ['Elemento 1', 'Elemento 2'], ordered: false } },
        { type: 'table', label: 'Tabla', icon: Table, defaults: { type: 'table' as const, headers: ['Columna 1', 'Columna 2'], rows: [['Celda 1', 'Celda 2']] } },
        { type: 'image', label: 'Imagen', icon: ImageIcon, defaults: { type: 'image' as const, url: '', alt: '' } },
        { type: 'container', label: 'Contenedor', icon: Box, defaults: { type: 'container' as const, showTitle: true, showText: false, title: 'Nuevo contenedor', children: [] } },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-white/20">
                <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                    <FileText size={16} />
                    Estructura
                </h2>
            </div>

            {/* Tree view */}
            <div className="flex-1 overflow-auto p-2">
                {sections.length === 0 ? (
                    <div className="text-center py-8 text-white/60 text-sm">
                        No hay componentes.<br />
                        Añade uno para empezar.
                    </div>
                ) : (
                    sections.map(section => (
                        <TreeItem key={section.id} section={section} depth={0} />
                    ))
                )}
            </div>

            {/* Add component */}
            <div className="p-3 border-t border-white/20">
                <div className="relative">
                    <button
                        onClick={() => setShowAddMenu(!showAddMenu)}
                        className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors text-sm font-medium"
                    >
                        <Plus size={16} />
                        Añadir componente
                    </button>

                    {showAddMenu && (
                        <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-lg shadow-xl overflow-hidden animate-fade-in">
                            {addComponents.map(comp => (
                                <button
                                    key={comp.type}
                                    onClick={() => {
                                        addSection(comp.defaults);
                                        setShowAddMenu(false);
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left text-sm text-gray-700"
                                >
                                    <comp.icon size={16} className="text-gray-400" />
                                    {comp.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
