import React from 'react';
import { useDocumentStore } from '../../store/documentStore';

export const CoverPage: React.FC = () => {
    const { cover, setCover } = useDocumentStore();

    if (cover.type === 'html' && cover.htmlContent) {
        return (
            <div
                className="canvas-page mb-6"
                dangerouslySetInnerHTML={{ __html: cover.htmlContent }}
            />
        );
    }

    return (
        <div className="canvas-page mb-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-fwp-500/10 to-accent-500/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent-500/10 to-fwp-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
            </div>

            {/* Logo placeholder */}
            {cover.logoUrl && (
                <img
                    src={cover.logoUrl}
                    alt="Logo"
                    className="w-32 h-32 object-contain mb-8"
                />
            )}

            {/* Title */}
            <h1
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => setCover({ title: e.currentTarget.textContent || '' })}
                className="text-4xl font-bold text-gray-800 mb-4 outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-4 py-2 relative z-10"
            >
                {cover.title}
            </h1>

            {/* Subtitle */}
            <p
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => setCover({ subtitle: e.currentTarget.textContent || '' })}
                className="text-xl text-gray-600 mb-12 outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-4 py-2 relative z-10"
            >
                {cover.subtitle}
            </p>

            {/* Decorative line */}
            <div className="w-32 h-1 bg-gradient-to-r from-fwp-500 to-accent-500 rounded-full mb-12 relative z-10" />

            {/* Author */}
            <p
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => setCover({ author: e.currentTarget.textContent || '' })}
                className="text-lg font-medium text-gray-700 mb-2 outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-4 py-2 relative z-10"
            >
                {cover.author}
            </p>

            {/* Date */}
            <p
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => setCover({ date: e.currentTarget.textContent || '' })}
                className="text-gray-500 outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-4 py-2 relative z-10"
            >
                {cover.date}
            </p>
        </div>
    );
};
