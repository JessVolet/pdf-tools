import React from 'react';
import { Section } from '../../types';
import { useDocumentStore } from '../../store/documentStore';
import { TextRenderer } from './TextRenderer';
import { ListRenderer } from './ListRenderer';
import { TableRenderer } from './TableRenderer';
import { ImageRenderer } from './ImageRenderer';
import { ContainerRenderer } from './ContainerRenderer';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';

interface Props {
    section: Section;
    parentId?: string;
}

export const SectionRenderer: React.FC<Props> = ({ section, parentId }) => {
    const deleteSection = useDocumentStore(s => s.deleteSection);

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: section.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const renderContent = () => {
        switch (section.content.type) {
            case 'text':
                return <TextRenderer id={section.id} component={section.content} />;
            case 'list':
                return <ListRenderer id={section.id} component={section.content} />;
            case 'table':
                return <TableRenderer id={section.id} component={section.content} />;
            case 'image':
                return <ImageRenderer id={section.id} component={section.content} />;
            case 'container':
                return <ContainerRenderer id={section.id} component={section.content} />;
            default:
                return null;
        }
    };

    const getTypeBadge = () => {
        const typeMap = {
            text: 'Texto',
            list: 'Lista',
            table: 'Tabla',
            image: 'Imagen',
            container: 'Contenedor',
        };
        return typeMap[section.content.type] || section.content.type;
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="relative group animate-fade-in"
        >
            {/* Drag handle and controls */}
            <div
                className="absolute -left-10 top-0 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                data-no-print
            >
                <button
                    {...attributes}
                    {...listeners}
                    className="p-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded"
                >
                    <GripVertical size={16} />
                </button>
                <button
                    onClick={() => deleteSection(section.id)}
                    className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            {/* Type badge */}
            <div
                className="absolute -left-10 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity"
                data-no-print
            >
                <span className={`type-badge type-${section.content.type}`}>
                    {getTypeBadge()}
                </span>
            </div>

            {/* Content */}
            <div className="section-content">
                {renderContent()}
            </div>
        </div>
    );
};
