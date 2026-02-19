import { useLocalStorage } from './useLocalStorage';
import type { StudyRecord } from '../types';

export function useStudyRecords() {
    const [records, setRecords] = useLocalStorage<StudyRecord[]>('study_records', []);

    const addRecord = (subjectId: string, timeInfo: { durationSeconds?: number, startTime?: number, endTime?: number }, note?: string) => {
        let start: number;
        let end: number;

        if (timeInfo.startTime && timeInfo.endTime) {
            start = timeInfo.startTime;
            end = timeInfo.endTime;
        } else if (timeInfo.durationSeconds) {
            end = Date.now();
            start = end - timeInfo.durationSeconds * 1000;
        } else {
            console.error('Invalid time info provided to addRecord');
            return;
        }

        const newRecord: StudyRecord = {
            id: crypto.randomUUID(),
            subjectId,
            startTime: start,
            endTime: end,
            note,
        };
        setRecords([newRecord, ...records]); // 新しい記録を先頭に
    };

    const getRecentRecords = (limit: number = 5) => {
        return records.slice(0, limit);
    };

    return { records, addRecord, getRecentRecords };
}
