export interface Subject {
    id: string;
    name: string;
    color: string;
}

export interface StudyRecord {
    id: string;
    subjectId: string;
    startTime: number;
    endTime: number;
    note?: string;
}

export interface LifestyleRecord {
    id: string;
    type: 'wake' | 'bed';
    timestamp: number;
}
