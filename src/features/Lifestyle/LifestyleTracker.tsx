import { useState } from 'react';
import { useLifestyleRecords } from '../../hooks/useLifestyleRecords';
import { Sun, Moon, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { ja } from 'date-fns/locale';

export const LifestyleTracker: React.FC = () => {
    const { records, addLifestyleRecord, deleteLifestyleRecord } = useLifestyleRecords();
    const [manualDate, setManualDate] = useState(new Date().toISOString().split('T')[0]);
    const [manualTime, setManualTime] = useState('07:00');
    const [manualType, setManualType] = useState<'wake' | 'bed'>('wake');

    const handleQuickLog = (type: 'wake' | 'bed') => {
        addLifestyleRecord(type, Date.now());
    };

    const handleManualLog = () => {
        const timestamp = new Date(`${manualDate}T${manualTime}`).getTime();
        addLifestyleRecord(manualType, timestamp);
    };

    const sortedRecords = [...records].sort((a, b) => b.timestamp - a.timestamp);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
            <h2 className="text-xl font-bold text-gray-800 mb-6">生活習慣記録</h2>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <button
                    onClick={() => handleQuickLog('wake')}
                    className="flex flex-col items-center justify-center p-6 bg-orange-100 hover:bg-orange-200 text-orange-600 rounded-lg transition-colors"
                >
                    <Sun size={32} className="mb-2" />
                    <span className="font-bold">起床</span>
                    <span className="text-xs mt-1">今起きた</span>
                </button>
                <button
                    onClick={() => handleQuickLog('bed')}
                    className="flex flex-col items-center justify-center p-6 bg-indigo-100 hover:bg-indigo-200 text-indigo-600 rounded-lg transition-colors"
                >
                    <Moon size={32} className="mb-2" />
                    <span className="font-bold">就寝</span>
                    <span className="text-xs mt-1">今寝る</span>
                </button>
            </div>

            <div className="mb-8 border-t pt-6">
                <h3 className="text-sm font-bold text-gray-600 mb-3">手動入力</h3>
                <div className="flex gap-2 mb-2">
                    <input
                        type="date"
                        value={manualDate}
                        onChange={(e) => setManualDate(e.target.value)}
                        className="flex-1 p-2 border rounded text-sm"
                    />
                    <input
                        type="time"
                        value={manualTime}
                        onChange={(e) => setManualTime(e.target.value)}
                        className="w-24 p-2 border rounded text-sm"
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        value={manualType}
                        onChange={(e) => setManualType(e.target.value as 'wake' | 'bed')}
                        className="flex-1 p-2 border rounded text-sm"
                    >
                        <option value="wake">起床</option>
                        <option value="bed">就寝</option>
                    </select>
                    <button
                        onClick={handleManualLog}
                        className="bg-gray-800 text-white px-4 py-2 rounded text-sm hover:bg-gray-700"
                    >
                        追加
                    </button>
                </div>
            </div>

            <div>
                <h3 className="text-sm font-bold text-gray-600 mb-3">最近の記録</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                    {sortedRecords.length === 0 && (
                        <p className="text-gray-400 text-sm text-center py-4">記録がありません</p>
                    )}
                    {sortedRecords.map((record) => (
                        <div key={record.id} className="flex justify-between items-center p-3 bg-gray-50 rounded border border-gray-100">
                            <div className="flex items-center gap-3">
                                {record.type === 'wake' ? (
                                    <Sun size={18} className="text-orange-500" />
                                ) : (
                                    <Moon size={18} className="text-indigo-500" />
                                )}
                                <div>
                                    <div className="text-sm font-medium text-gray-800">
                                        {record.type === 'wake' ? '起床' : '就寝'}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        {format(record.timestamp, 'M/d HH:mm', { locale: ja })}
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => deleteLifestyleRecord(record.id)}
                                className="text-gray-400 hover:text-red-500 p-1"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
