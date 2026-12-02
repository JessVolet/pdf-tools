import React, { useRef } from 'react';
import { useDocumentStore } from '../../store/documentStore';
import { SectionRenderer } from '../renderers';
import { CoverPage } from '../CoverPage/CoverPage';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { getPreset, generatePresetCSS } from '../../presets/presets';

export const Canvas: React.FC = () => {
    const { sections, customCSS, activePresetId, showCover, moveSection } = useDocumentStore();
    const canvasRef = useRef<HTMLDivElement>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            const oldIndex = sections.findIndex(s => s.id === active.id);
            const newIndex = sections.findIndex(s => s.id === over.id);
            moveSection(oldIndex, newIndex);
        }
    };

    const preset = getPreset(activePresetId);
    const presetCSS = generatePresetCSS(preset);

    return (
        <div className="h-full overflow-auto bg-gray-100 p-6">
            {/* Inject styles */}
            <style>{presetCSS}</style>
            <style>{customCSS}</style>

            {/* Canvas container */}
            <div ref={canvasRef} id="pdf-canvas" className="canvas-wrapper">
                {/* Cover page */}
                {showCover && <CoverPage />}

                {/* Document content */}
                <div className="canvas-page">
                    <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={handleDragEnd}
                    >
                        <SortableContext
                            items={sections.map(s => s.id)}
                            strategy={verticalListSortingStrategy}
                        >
                            <div className="space-y-6 pl-12">
                                {sections.map(section => (
                                    <SectionRenderer key={section.id} section={section} />
                                ))}
                            </div>
                        </SortableContext>
                    </DndContext>

                    {sections.length === 0 && (
                        <div className="text-center py-20 text-gray-400">
                            <p className="text-lg mb-2">Tu documento está vacío</p>
                            <p className="text-sm">Usa el panel izquierdo para añadir componentes</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Export ref getter for PDF export
export const getCanvasElement = () => document.getElementById('pdf-canvas');
