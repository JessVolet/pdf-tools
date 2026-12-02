import html2pdf from 'html2pdf.js';
import { getPreset, generatePresetCSS } from '../presets/presets';

interface ExportOptions {
    filename?: string;
    presetId: string;
    customCSS: string;
}

export const exportToPDF = async (
    canvasElement: HTMLElement | null,
    options: ExportOptions
): Promise<void> => {
    if (!canvasElement) {
        console.error('Canvas element not found');
        return;
    }

    const { filename = 'documento.pdf', presetId, customCSS } = options;

    // Clone the canvas to avoid modifying the original
    const clone = canvasElement.cloneNode(true) as HTMLElement;

    // Remove any UI overlays or edit controls
    clone.querySelectorAll('[data-no-print]').forEach(el => el.remove());
    clone.querySelectorAll('.drag-handle').forEach(el => el.remove());
    clone.querySelectorAll('[contenteditable]').forEach(el => {
        el.removeAttribute('contenteditable');
    });

    // Create a wrapper with all styles
    const wrapper = document.createElement('div');
    wrapper.style.width = '210mm';
    wrapper.style.background = 'white';

    // Add preset CSS
    const preset = getPreset(presetId);
    const presetStyle = document.createElement('style');
    presetStyle.textContent = generatePresetCSS(preset);
    wrapper.appendChild(presetStyle);

    // Add custom CSS
    if (customCSS) {
        const customStyle = document.createElement('style');
        customStyle.textContent = customCSS;
        wrapper.appendChild(customStyle);
    }

    // Add the cloned content
    wrapper.appendChild(clone);

    // Configure html2pdf options
    const pdfOptions = {
        margin: 0,
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            letterRendering: true,
            logging: false,
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait' as const,
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    // Generate PDF
    try {
        await html2pdf().set(pdfOptions).from(wrapper).save();
    } catch (error) {
        console.error('Error generating PDF:', error);
        throw error;
    }
};

/**
 * Preview PDF in a new tab (for debugging)
 */
export const previewPDF = async (
    canvasElement: HTMLElement | null,
    options: ExportOptions
): Promise<void> => {
    if (!canvasElement) {
        console.error('Canvas element not found');
        return;
    }

    const clone = canvasElement.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('[data-no-print]').forEach(el => el.remove());
    clone.querySelectorAll('.drag-handle').forEach(el => el.remove());

    const preset = getPreset(options.presetId);

    const wrapper = document.createElement('div');
    const presetStyle = document.createElement('style');
    presetStyle.textContent = generatePresetCSS(preset);

    if (options.customCSS) {
        const customStyle = document.createElement('style');
        customStyle.textContent = options.customCSS;
        wrapper.appendChild(customStyle);
    }

    wrapper.appendChild(presetStyle);
    wrapper.appendChild(clone);

    const pdfOptions = {
        margin: 0,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const },
    };

    try {
        const pdfResult = await html2pdf().set(pdfOptions).from(wrapper).outputPdf('blob');
        const pdfBlob = pdfResult instanceof Blob ? pdfResult : new Blob([pdfResult as BlobPart]);
        const url = URL.createObjectURL(pdfBlob);
        window.open(url, '_blank');
    } catch (error) {
        console.error('Error previewing PDF:', error);
        throw error;
    }
};
