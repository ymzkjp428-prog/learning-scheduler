import { useState } from 'react';
import { useTimer } from '../../hooks/useTimer';
import { useSubjects } from '../../hooks/useSubjects';
import { useStudyRecords } from '../../hooks/useStudyRecords';
import { Play, Pause, Square } from 'lucide-react';

export const Timer: React.FC = () => {
    const { time, isRunning, start, pause, reset, formatTime } = useTimer();
    const { subjects } = useSubjects();
    const { addRecord } = useStudyRecords();
    const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
    const [note, setNote] = useState('');

    const handleStop = () => {
        if (!selectedSubjectId) {
            alert('科目を選択してください');
            return;
        }
        if (time > 0) {
            if (confirm('学習記録を保存しますか？')) {
                addRecord(selectedSubjectId, { durationSeconds: time }, note);
                reset();
                setNote('');
            }
        }
    };

    const toggleTimer = () => {
        if (!selectedSubjectId) {
            alert('科目を選択してください');
            return;
        }
        if (isRunning) {
            pause();
        } else {
            start();
        }
    };

    const currentSubject = subjects.find(s => s.id === selectedSubjectId);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md text-center max-w-md mx-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-4">学習タイマー</h2>

            <div className="mb-6">
                <select
                    value={selectedSubjectId}
                    onChange={(e) => setSelectedSubjectId(e.target.value)}
                    className="w-full p-2 border rounded-md text-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    disabled={isRunning || time > 0}
                >
                    <option value="">科目を選択</option>
                    {subjects.map(subject => (
                        <option key={subject.id} value={subject.id}>
                            {subject.name}
                        </option>
                    ))}
                </select>
            </div>

            <div
                className="text-6xl font-mono font-bold text-gray-800 mb-8 transition-colors duration-300"
                style={{ color: currentSubject?.color || '#374151' }}
            >
                {formatTime(time)}
            </div>

            <div className="flex flex-col gap-4">
                <button
                    onClick={toggleTimer}
                    disabled={!selectedSubjectId}
                    className={`flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-bold text-xl transition-all active:scale-95 shadow-lg ${!selectedSubjectId ? 'bg-gray-300 cursor-not-allowed' :
                        isRunning ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                >
                    {isRunning ? <Pause size={24} /> : <Play size={24} />}
                    {isRunning ? '一時停止' : time > 0 ? '再開' : '開始'}
                </button>

                {(time > 0 && !isRunning) && (
                    <div className="space-y-4 animate-fade-in">
                        <input
                            type="text"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="メモ (オプション)"
                            className="w-full p-2 border rounded-md text-sm"
                        />
                        <button
                            onClick={handleStop}
                            className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-green-500 text-white font-bold text-xl hover:bg-green-600 transition-all active:scale-95 shadow-lg"
                        >
                            <Square size={24} />
                            終了して保存
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
