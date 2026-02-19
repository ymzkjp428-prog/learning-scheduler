
import { useStudyRecords } from '../../hooks/useStudyRecords';
import { useSubjects } from '../../hooks/useSubjects';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';

export const RecordList: React.FC = () => {
    const { getRecentRecords } = useStudyRecords();
    const { subjects } = useSubjects();
    const records = getRecentRecords(10); // 最近の10件を表示

    if (records.length === 0) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md h-full">
                <h2 className="text-xl font-bold text-gray-800 mb-4">学習履歴</h2>
                <div className="text-gray-500 text-center py-8">
                    まだ学習記録がありません。<br />
                    タイマーを使って学習を始めましょう！
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md h-full overflow-hidden flex flex-col">
            <h2 className="text-xl font-bold text-gray-800 mb-4">学習履歴 (最新10件)</h2>
            <div className="overflow-y-auto flex-1 pr-2">
                <ul className="space-y-3">
                    {records.map(record => {
                        const subject = subjects.find(s => s.id === record.subjectId);
                        const duration = Math.round((record.endTime - record.startTime) / 1000);
                        const hours = Math.floor(duration / 3600);
                        const minutes = Math.floor((duration % 3600) / 60);
                        const seconds = duration % 60;
                        const durationText = hours > 0
                            ? `${hours}時間 ${minutes}分`
                            : `${minutes}分 ${seconds}秒`;

                        return (
                            <li key={record.id} className="border-b last:border-b-0 pb-3 last:pb-0">
                                <div className="flex justify-between items-start mb-1">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="w-3 h-3 rounded-full flex-shrink-0"
                                            style={{ backgroundColor: subject?.color || '#ccc' }}
                                        ></span>
                                        <span className="font-medium text-gray-800 line-clamp-1">
                                            {subject?.name || '不明な科目'}
                                        </span>
                                    </div>
                                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                                        {format(record.startTime, 'M/d HH:mm', { locale: ja })}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center ml-5">
                                    <span className="text-lg font-bold text-gray-700">
                                        {durationText}
                                    </span>
                                </div>
                                {record.note && (
                                    <div className="ml-5 mt-1 text-xs text-gray-500 bg-gray-50 p-1.5 rounded">
                                        {record.note}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};
