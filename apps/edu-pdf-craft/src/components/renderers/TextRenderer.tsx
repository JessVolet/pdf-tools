import React from 'react';
import { TextComponent } from '../../types';
import { useDocumentStore } from '../../store/documentStore';

interface Props {
    id: string;
    component: TextComponent;
}

export const TextRenderer: React.FC<Props> = ({ id, component }) => {
    const updateSection = useDocumentStore(s => s.updateSection);

    const handleInput = (e: React.FormEvent<HTMLElement>) => {
        const target = e.target as HTMLElement;
        updateSection(id, { content: target.innerHTML });
    };

    const Tag = component.level ? (`h${component.level}` as keyof JSX.IntrinsicElements) : 'p';

    return (
        <Tag
            contentEditable
            suppressContentEditableWarning
            onBlur={handleInput}
            dangerouslySetInnerHTML={{ __html: component.content }}
            className="outline-none transition-colors hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-1 -mx-1"
        />
    );
};
