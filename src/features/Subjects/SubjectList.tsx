import { useState } from 'react';
import { useSubjects } from '../../hooks/useSubjects';
import { Trash2, Plus, Edit2, X, Check } from 'lucide-react';

export const SubjectList: React.FC = () => {
    const { subjects, addSubject, removeSubject, updateSubject } = useSubjects();
    const [isAdding, setIsAdding] = useState(false);
    const [newSubjectName, setNewSubjectName] = useState('');
    const [newSubjectColor, setNewSubjectColor] = useState('#3b82f6');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editName, setEditName] = useState('');
    const [editColor, setEditColor] = useState('');

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (newSubjectName.trim()) {
            addSubject(newSubjectName, newSubjectColor);
            setNewSubjectName('');
            setNewSubjectColor('#3b82f6');
            setIsAdding(false);
        }
    };

    const startEditing = (subject: { id: string, name: string, color: string }) => {
        setEditingId(subject.id);
        setEditName(subject.name);
        setEditColor(subject.color);
    };

    const saveEdit = () => {
        if (editingId && editName.trim()) {
            updateSubject(editingId, editName, editColor);
            setEditingId(null);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">科目管理</h2>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="flex items-center gap-1 text-sm bg-blue-500 text-white px-3 py-1.5 rounded-md hover:bg-blue-600 transition-colors"
                >
                    {isAdding ? <X size={16} /> : <Plus size={16} />}
                    {isAdding ? 'キャンセル' : '追加'}
                </button>
            </div>

            {isAdding && (
                <form onSubmit={handleAdd} className="mb-4 p-4 bg-gray-50 rounded-md border border-gray-200">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={newSubjectName}
                            onChange={(e) => setNewSubjectName(e.target.value)}
                            placeholder="科目名 (例: 日本史)"
                            className="flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                        />
                        <input
                            type="color"
                            value={newSubjectColor}
                            onChange={(e) => setNewSubjectColor(e.target.value)}
                            className="w-10 h-10 p-1 border rounded-md cursor-pointer"
                        />
                        <button
                            type="submit"
                            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
                        >
                            <Check size={20} />
                        </button>
                    </div>
                </form>
            )}

            <ul className="space-y-2">
                {subjects.map((subject) => (
                    <li key={subject.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md border border-gray-100 group hover:border-gray-300 transition-colors">
                        {editingId === subject.id ? (
                            <div className="flex items-center gap-2 w-full">
                                <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="flex-1 px-2 py-1 border rounded"
                                />
                                <input
                                    type="color"
                                    value={editColor}
                                    onChange={(e) => setEditColor(e.target.value)}
                                    className="w-8 h-8 p-0 border rounded cursor-pointer"
                                />
                                <button onClick={saveEdit} className="text-green-500 hover:text-green-700">
                                    <Check size={18} />
                                </button>
                                <button onClick={() => setEditingId(null)} className="text-gray-400 hover:text-gray-600">
                                    <X size={18} />
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center gap-3">
                                    <span
                                        className="w-4 h-4 rounded-full"
                                        style={{ backgroundColor: subject.color }}
                                    ></span>
                                    <span className="font-medium text-gray-700">{subject.name}</span>
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => startEditing(subject)}
                                        className="text-gray-400 hover:text-blue-500"
                                        title="編集"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => removeSubject(subject.id)}
                                        className="text-gray-400 hover:text-red-500"
                                        title="削除"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};
