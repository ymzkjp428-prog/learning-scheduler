import { useStatistics } from '../../hooks/useStatistics';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Trophy, Clock, Calendar } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const { weeklyTotal, monthlyTotal, totalTime, weeklyChartData, subjectStats } = useStatistics();

    const formatDuration = (ms: number) => {
        const hours = Math.floor(ms / 1000 / 3600);
        const minutes = Math.floor((ms / 1000 % 3600) / 60);
        return `${hours}時間 ${minutes}分`;
    };

    // Mock comparison data
    const classAverageWeekly = 15 * 60 * 60 * 1000; // 15 hours
    const userPercentile = Math.min(99, Math.round((weeklyTotal / classAverageWeekly) * 50) + 20); // Fake percentile

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                    <div className="flex items-center gap-2 text-gray-500 mb-1">
                        <Clock size={20} />
                        <span className="text-sm font-bold">週間合計</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{formatDuration(weeklyTotal)}</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                    <div className="flex items-center gap-2 text-gray-500 mb-1">
                        <Calendar size={20} />
                        <span className="text-sm font-bold">月間合計</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{formatDuration(monthlyTotal)}</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
                    <div className="flex items-center gap-2 text-gray-500 mb-1">
                        <Trophy size={20} />
                        <span className="text-sm font-bold">総合計</span>
                    </div>
                    <div className="text-2xl font-bold text-gray-800">{formatDuration(totalTime)}</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">週間学習時間 (分)</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyChartData}>
                                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                                />
                                <Bar dataKey="minutes" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">科目別内訳</h3>
                    <div className="space-y-4">
                        {subjectStats.map((subject) => (
                            <div key={subject.name}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium text-gray-700">{subject.name}</span>
                                    <span className="text-gray-500">{subject.totalHours}時間</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div
                                        className="h-2.5 rounded-full"
                                        style={{
                                            width: `${Math.min(100, (subject.totalSeconds / (weeklyTotal / 1000 || 1)) * 100)}%`, // Relative to weekly total for visual bar (approx)
                                            backgroundColor: subject.color
                                        }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">クラス比較 (Beta)</h3>
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                            <div className="flex items-center gap-2 mb-2">
                                <Trophy className="text-purple-600" size={20} />
                                <span className="font-bold text-purple-900">あなたの順位</span>
                            </div>
                            <p className="text-purple-800 text-sm">
                                クラス平均と比較して、あなたの学習時間は上位 <span className="font-bold text-xl">{userPercentile}%</span> に位置しています！
                            </p>
                            <div className="mt-3 text-xs text-purple-600/70">
                                ※ このデータはデモ用の仮想データと比較しています。
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
