import React, { useState } from 'react';
import { useDocumentStore } from '../../store/documentStore';
import { presets, getPreset } from '../../presets/presets';
import { parseHTML, parseCoverHTML } from '../../utils/htmlParser';
import {
    Palette,
    Code,
    FileUp,
    Download,
    Eye,
    EyeOff,
    Trash2,
    Book,
    RefreshCw,
} from 'lucide-react';
import { exportToPDF } from '../../utils/pdfExport';
import { getCanvasElement } from '../CenterPanel/Canvas';

export const StylesPanel: React.FC = () => {
    const {
        customCSS,
        setCustomCSS,
        activePresetId,
        setActivePreset,
        showCover,
        setShowCover,
        setCover,
        importSections,
        resetDocument,
    } = useDocumentStore();

    const [showImportModal, setShowImportModal] = useState(false);
    const [importHTML, setImportHTML] = useState('');
    const [isExporting, setIsExporting] = useState(false);

    const handleImport = () => {
        const sections = parseHTML(importHTML);
        importSections(sections);
        setShowImportModal(false);
        setImportHTML('');
    };

    const handleImportCover = () => {
        const htmlContent = parseCoverHTML(importHTML);
        setCover({ type: 'html', htmlContent });
        setShowImportModal(false);
        setImportHTML('');
    };

    const handleExport = async () => {
        setIsExporting(true);
        try {
            await exportToPDF(getCanvasElement(), {
                filename: 'documento.pdf',
                presetId: activePresetId,
                customCSS,
            });
        } catch (error) {
            console.error('Export failed:', error);
        } finally {
            setIsExporting(false);
        }
    };

    const activePreset = getPreset(activePresetId);

    return (
        <div className="h-full flex flex-col bg-white">
            {/* Header */}
            <div className="p-4 border-b bg-gradient-to-r from-fwp-600 to-accent-600">
                <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Palette size={16} />
                    Estilos y Exportación
                </h2>
            </div>

            <div className="flex-1 overflow-auto">
                {/* Preset selector */}
                <div className="p-4 border-b">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide block mb-2">
                        Preset de estilos
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {presets.map(preset => (
                            <button
                                key={preset.id}
                                onClick={() => setActivePreset(preset.id)}
                                className={`p-3 rounded-lg border-2 text-left transition-all ${activePresetId === preset.id
                                        ? 'border-fwp-500 bg-fwp-50'
                                        : 'border-gray-200 hover:border-gray-300'
                                    }`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <div
                                        className="w-4 h-4 rounded-full"
                                        style={{ background: preset.colors.primary }}
                                    />
                                    <span className="text-sm font-medium text-gray-700">{preset.name}</span>
                                </div>
                                <div className="flex gap-1">
                                    {Object.values(preset.colors).slice(0, 4).map((color, i) => (
                                        <div
                                            key={i}
                                            className="w-3 h-3 rounded-sm"
                                            style={{ background: color }}
                                        />
                                    ))}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Custom CSS */}
                <div className="p-4 border-b">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide flex items-center gap-2 mb-2">
                        <Code size={12} />
                        CSS Personalizado
                    </label>
                    <textarea
                        value={customCSS}
                        onChange={(e) => setCustomCSS(e.target.value)}
                        placeholder=".canvas-page h1 { color: #333; }&#10;.canvas-page p { line-height: 2; }"
                        className="w-full h-32 p-3 font-mono text-xs bg-gray-900 text-green-400 rounded-lg resize-none focus:ring-2 focus:ring-fwp-500 focus:outline-none"
                    />
                </div>

                {/* Cover settings */}
                <div className="p-4 border-b">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide flex items-center gap-2 mb-3">
                        <Book size={12} />
                        Portada
                    </label>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">Mostrar portada</span>
                        <button
                            onClick={() => setShowCover(!showCover)}
                            className={`p-2 rounded-lg transition-colors ${showCover ? 'bg-fwp-100 text-fwp-700' : 'bg-gray-100 text-gray-400'
                                }`}
                        >
                            {showCover ? <Eye size={18} /> : <EyeOff size={18} />}
                        </button>
                    </div>
                </div>

                {/* Import section */}
                <div className="p-4 border-b">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide flex items-center gap-2 mb-3">
                        <FileUp size={12} />
                        Importar HTML
                    </label>
                    <button
                        onClick={() => setShowImportModal(true)}
                        className="w-full py-2.5 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2"
                    >
                        <FileUp size={16} />
                        Abrir importador
                    </button>
                </div>
            </div>

            {/* Actions */}
            <div className="p-4 border-t space-y-2">
                <button
                    onClick={handleExport}
                    disabled={isExporting}
                    className="w-full py-3 px-4 bg-gradient-to-r from-fwp-600 to-accent-600 hover:from-fwp-700 hover:to-accent-700 text-white rounded-lg transition-all text-sm font-medium flex items-center justify-center gap-2 shadow-lg shadow-fwp-500/25 disabled:opacity-50"
                >
                    {isExporting ? (
                        <>
                            <RefreshCw size={16} className="animate-spin" />
                            Exportando...
                        </>
                    ) : (
                        <>
                            <Download size={16} />
                            Exportar PDF
                        </>
                    )}
                </button>
                <button
                    onClick={resetDocument}
                    className="w-full py-2.5 px-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors text-sm font-medium flex items-center justify-center gap-2"
                >
                    <Trash2 size={16} />
                    Limpiar documento
                </button>
            </div>

            {/* Import Modal */}
            {showImportModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] flex flex-col">
                        <div className="p-6 border-b">
                            <h3 className="text-lg font-semibold text-gray-800">Importar HTML</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Pega tu código HTML para convertirlo en componentes
                            </p>
                        </div>
                        <div className="p-6 flex-1 overflow-auto">
                            <textarea
                                value={importHTML}
                                onChange={(e) => setImportHTML(e.target.value)}
                                placeholder="<h1>Mi título</h1>&#10;<p>Mi párrafo...</p>&#10;<ul><li>Elemento 1</li></ul>"
                                className="w-full h-64 p-4 font-mono text-sm bg-gray-50 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-fwp-500 focus:border-fwp-500 focus:outline-none"
                            />
                        </div>
                        <div className="p-6 border-t flex justify-end gap-3">
                            <button
                                onClick={() => setShowImportModal(false)}
                                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={handleImportCover}
                                className="px-4 py-2 bg-accent-100 text-accent-700 hover:bg-accent-200 rounded-lg transition-colors"
                            >
                                Como portada
                            </button>
                            <button
                                onClick={handleImport}
                                className="px-4 py-2 bg-fwp-600 text-white hover:bg-fwp-700 rounded-lg transition-colors"
                            >
                                Importar contenido
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
