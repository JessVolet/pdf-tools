import React from 'react';
import { ListComponent } from '../../types';
import { useDocumentStore } from '../../store/documentStore';
import { Plus, X } from 'lucide-react';

interface Props {
    id: string;
    component: ListComponent;
}

export const ListRenderer: React.FC<Props> = ({ id, component }) => {
    const updateSection = useDocumentStore(s => s.updateSection);

    const handleItemChange = (index: number, value: string) => {
        const newItems = [...component.items];
        newItems[index] = value;
        updateSection(id, { items: newItems });
    };

    const addItem = () => {
        updateSection(id, { items: [...component.items, ''] });
    };

    const removeItem = (index: number) => {
        const newItems = component.items.filter((_, i) => i !== index);
        updateSection(id, { items: newItems });
    };

    const ListTag = component.ordered ? 'ol' : 'ul';

    return (
        <div className="group relative">
            <ListTag className={component.ordered ? 'list-decimal' : 'list-disc'}>
                {component.items.map((item, index) => (
                    <li key={index} className="relative group/item flex items-start gap-2">
                        <span
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={(e) => handleItemChange(index, e.currentTarget.textContent || '')}
                            className="flex-1 outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded px-1 -mx-1"
                        >
                            {item}
                        </span>
                        <button
                            onClick={() => removeItem(index)}
                            className="opacity-0 group-hover/item:opacity-100 text-red-400 hover:text-red-600 p-0.5 transition-opacity"
                            data-no-print
                        >
                            <X size={14} />
                        </button>
                    </li>
                ))}
            </ListTag>
            <button
                onClick={addItem}
                className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-xs text-fwp-600 hover:text-fwp-800 mt-2 transition-opacity"
                data-no-print
            >
                <Plus size={14} /> Añadir elemento
            </button>
        </div>
    );
};
