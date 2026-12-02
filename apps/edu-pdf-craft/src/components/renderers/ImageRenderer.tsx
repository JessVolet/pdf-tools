import React, { useState } from 'react';
import { ImageComponent } from '../../types';
import { useDocumentStore } from '../../store/documentStore';
import { ImageIcon, Edit2, Check, X } from 'lucide-react';

interface Props {
    id: string;
    component: ImageComponent;
}

export const ImageRenderer: React.FC<Props> = ({ id, component }) => {
    const updateSection = useDocumentStore(s => s.updateSection);
    const [isEditing, setIsEditing] = useState(false);
    const [tempUrl, setTempUrl] = useState(component.url);
    const [tempAlt, setTempAlt] = useState(component.alt);
    const [imageError, setImageError] = useState(false);

    const handleSave = () => {
        updateSection(id, { url: tempUrl, alt: tempAlt });
        setIsEditing(false);
        setImageError(false);
    };

    const handleCancel = () => {
        setTempUrl(component.url);
        setTempAlt(component.alt);
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="border-2 border-dashed border-fwp-300 rounded-lg p-4 bg-fwp-50/50" data-no-print>
                <div className="space-y-3">
                    <div>
                        <label className="text-xs font-medium text-gray-600 block mb-1">URL de la imagen</label>
                        <input
                            type="url"
                            value={tempUrl}
                            onChange={(e) => setTempUrl(e.target.value)}
                            placeholder="https://ejemplo.com/imagen.jpg"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-fwp-500 focus:border-fwp-500"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-600 block mb-1">Texto alternativo</label>
                        <input
                            type="text"
                            value={tempAlt}
                            onChange={(e) => setTempAlt(e.target.value)}
                            placeholder="Descripción de la imagen"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-fwp-500 focus:border-fwp-500"
                        />
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={handleSave}
                            className="flex items-center gap-1 px-3 py-1.5 bg-fwp-600 text-white rounded-md text-sm hover:bg-fwp-700 transition-colors"
                        >
                            <Check size={14} /> Guardar
                        </button>
                        <button
                            onClick={handleCancel}
                            className="flex items-center gap-1 px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md text-sm hover:bg-gray-300 transition-colors"
                        >
                            <X size={14} /> Cancelar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!component.url || imageError) {
        return (
            <div
                onClick={() => setIsEditing(true)}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer hover:border-fwp-400 hover:bg-fwp-50/50 transition-colors"
            >
                <ImageIcon size={48} className="text-gray-400 mb-2" />
                <span className="text-gray-500 text-sm">Haz clic para añadir imagen</span>
            </div>
        );
    }

    return (
        <div className="relative group">
            <img
                src={component.url}
                alt={component.alt}
                onError={() => setImageError(true)}
                className="max-w-full h-auto rounded-lg"
                style={{
                    width: component.width ? `${component.width}px` : undefined,
                    height: component.height ? `${component.height}px` : undefined,
                }}
            />
            <button
                onClick={() => setIsEditing(true)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-md hover:bg-white transition-all"
                data-no-print
            >
                <Edit2 size={16} className="text-gray-600" />
            </button>
            {component.alt && (
                <p className="text-xs text-gray-500 mt-1 italic">{component.alt}</p>
            )}
        </div>
    );
};
