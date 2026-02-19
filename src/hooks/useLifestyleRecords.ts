import { useLocalStorage } from './useLocalStorage';
import type { LifestyleRecord } from '../types';

export function useLifestyleRecords() {
    const [records, setRecords] = useLocalStorage<LifestyleRecord[]>('lifestyle_records', []);

    const addLifestyleRecord = (type: 'wake' | 'bed', timestamp: number) => {
        const newRecord: LifestyleRecord = {
            id: crypto.randomUUID(),
            type,
            timestamp,
        };
        setRecords([newRecord, ...records]);
    };

    const getRecentLifestyleRecords = (limit: number = 5) => {
        return records.slice(0, limit);
    };

    const deleteLifestyleRecord = (id: string) => {
        setRecords(records.filter(r => r.id !== id));
    };

    return { records, addLifestyleRecord, getRecentLifestyleRecords, deleteLifestyleRecord };
}
