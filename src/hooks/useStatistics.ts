import { useStudyRecords } from './useStudyRecords';
import { useSubjects } from './useSubjects';
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, format, isSameDay } from 'date-fns';
import { ja } from 'date-fns/locale';

export function useStatistics() {
    const { records } = useStudyRecords();
    const { subjects } = useSubjects();

    // 期間ごとの集計
    const calculateTotalTime = (from: number, to: number) => {
        return records
            .filter(r => r.startTime >= from && r.endTime <= to)
            .reduce((acc, curr) => acc + (curr.endTime - curr.startTime), 0);
    };

    const now = new Date();
    const weekStart = startOfWeek(now, { locale: ja });
    const weekEnd = endOfWeek(now, { locale: ja });
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    const weeklyTotal = calculateTotalTime(weekStart.getTime(), weekEnd.getTime());
    const monthlyTotal = calculateTotalTime(monthStart.getTime(), monthEnd.getTime());
    const totalTime = records.reduce((acc, curr) => acc + (curr.endTime - curr.startTime), 0);

    // グラフ用データ作成 (週間)
    const weeklyChartData = eachDayOfInterval({ start: weekStart, end: weekEnd }).map(day => {
        const dayStart = day.getTime();
        const dayEnd = day.setHours(23, 59, 59, 999);
        const dayTotal = calculateTotalTime(dayStart, dayEnd);
        return {
            name: format(day, 'E', { locale: ja }), // 月, 火...
            fullDate: format(day, 'yyyy-MM-dd'),
            minutes: Math.round(dayTotal / 1000 / 60),
        };
    });

    // 科目別集計
    const subjectStats = subjects.map(subject => {
        const subjectTotal = records
            .filter(r => r.subjectId === subject.id)
            .reduce((acc, curr) => acc + (curr.endTime - curr.startTime), 0);
        return {
            name: subject.name,
            color: subject.color,
            totalSeconds: Math.round(subjectTotal / 1000),
            totalHours: Math.round(subjectTotal / 1000 / 3600 * 10) / 10, // 小数点1位まで
        };
    }).sort((a, b) => b.totalSeconds - a.totalSeconds);

    return {
        weeklyTotal,
        monthlyTotal,
        totalTime,
        weeklyChartData,
        subjectStats,
    };
}
