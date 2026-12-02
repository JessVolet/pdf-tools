import React from 'react';
import { TableComponent } from '../../types';
import { useDocumentStore } from '../../store/documentStore';
import { Plus, X, GripVertical } from 'lucide-react';

interface Props {
    id: string;
    component: TableComponent;
}

export const TableRenderer: React.FC<Props> = ({ id, component }) => {
    const updateSection = useDocumentStore(s => s.updateSection);

    const handleHeaderChange = (index: number, value: string) => {
        const newHeaders = [...component.headers];
        newHeaders[index] = value;
        updateSection(id, { headers: newHeaders });
    };

    const handleCellChange = (rowIndex: number, cellIndex: number, value: string) => {
        const newRows = component.rows.map((row, ri) =>
            ri === rowIndex
                ? row.map((cell, ci) => (ci === cellIndex ? value : cell))
                : row
        );
        updateSection(id, { rows: newRows });
    };

    const addColumn = () => {
        updateSection(id, {
            headers: [...component.headers, 'Nueva columna'],
            rows: component.rows.map(row => [...row, '']),
        });
    };

    const removeColumn = (index: number) => {
        updateSection(id, {
            headers: component.headers.filter((_, i) => i !== index),
            rows: component.rows.map(row => row.filter((_, i) => i !== index)),
        });
    };

    const addRow = () => {
        updateSection(id, {
            rows: [...component.rows, new Array(component.headers.length).fill('')],
        });
    };

    const removeRow = (index: number) => {
        updateSection(id, {
            rows: component.rows.filter((_, i) => i !== index),
        });
    };

    return (
        <div className="group relative overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        {component.headers.map((header, i) => (
                            <th key={i} className="relative group/th">
                                <span
                                    contentEditable
                                    suppressContentEditableWarning
                                    onBlur={(e) => handleHeaderChange(i, e.currentTarget.textContent || '')}
                                    className="block w-full outline-none"
                                >
                                    {header}
                                </span>
                                {component.headers.length > 1 && (
                                    <button
                                        onClick={() => removeColumn(i)}
                                        className="absolute -top-2 -right-2 opacity-0 group-hover/th:opacity-100 bg-red-500 text-white rounded-full p-0.5 text-xs"
                                        data-no-print
                                    >
                                        <X size={10} />
                                    </button>
                                )}
                            </th>
                        ))}
                        <th className="w-8 p-0" data-no-print>
                            <button
                                onClick={addColumn}
                                className="opacity-0 group-hover:opacity-100 p-1 text-fwp-600 hover:text-fwp-800"
                            >
                                <Plus size={16} />
                            </button>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {component.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="group/row">
                            {row.map((cell, cellIndex) => (
                                <td key={cellIndex}>
                                    <span
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => handleCellChange(rowIndex, cellIndex, e.currentTarget.textContent || '')}
                                        className="block w-full outline-none hover:bg-fwp-50/50 focus:bg-fwp-100/50 rounded"
                                    >
                                        {cell}
                                    </span>
                                </td>
                            ))}
                            <td className="w-8 p-0" data-no-print>
                                <button
                                    onClick={() => removeRow(rowIndex)}
                                    className="opacity-0 group-hover/row:opacity-100 p-1 text-red-400 hover:text-red-600"
                                >
                                    <X size={14} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button
                onClick={addRow}
                className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-xs text-fwp-600 hover:text-fwp-800 mt-2 transition-opacity"
                data-no-print
            >
                <Plus size={14} /> Añadir fila
            </button>
        </div>
    );
};
