import { useLocalStorage } from './useLocalStorage';
import type { Subject } from '../types';

const defaultSubjects: Subject[] = [
    { id: '1', name: '数学', color: '#3b82f6' }, // blue-500
    { id: '2', name: '英語', color: '#ef4444' }, // red-500
    { id: '3', name: 'プログラミング', color: '#10b981' }, // emerald-500
];

export function useSubjects() {
    const [subjects, setSubjects] = useLocalStorage<Subject[]>('subjects', defaultSubjects);

    const addSubject = (name: string, color: string) => {
        const newSubject: Subject = {
            id: crypto.randomUUID(),
            name,
            color,
        };
        setSubjects([...subjects, newSubject]);
    };

    const removeSubject = (id: string) => {
        setSubjects(subjects.filter((s) => s.id !== id));
    };

    const updateSubject = (id: string, name: string, color: string) => {
        setSubjects(subjects.map((s) => s.id === id ? { ...s, name, color } : s));
    };

    return { subjects, addSubject, removeSubject, updateSubject };
}
