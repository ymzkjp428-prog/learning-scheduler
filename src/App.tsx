
import { useState } from 'react';
import { Timer } from './features/Timer/Timer';
import { SubjectList } from './features/Subjects/SubjectList';
import { RecordList } from './features/Records/RecordList';
import { ManualRecordForm } from './features/Records/ManualRecordForm';
import { LifestyleTracker } from './features/Lifestyle/LifestyleTracker';
import { Dashboard } from './features/Dashboard/Dashboard';
import { BookOpen, Clock, BarChart2, List, Sun } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'timer' | 'dashboard' | 'records' | 'lifestyle'>('timer');

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 pb-20 md:pb-0">
      <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white shadow-md">
            <BookOpen size={24} />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            StudyLog
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {activeTab === 'timer' && (
          <>
            <section className="animate-slide-up">
              <Timer />
            </section>
            <section className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <SubjectList />
            </section>
          </>
        )}

        {activeTab === 'dashboard' && (
          <section className="animate-slide-up">
            <Dashboard />
          </section>
        )}

        {activeTab === 'records' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start animate-slide-up">
            <ManualRecordForm />
            <RecordList />
          </div>
        )}

        {activeTab === 'lifestyle' && (
          <section className="animate-slide-up">
            <LifestyleTracker />
          </section>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
        <div className="flex justify-around items-center h-16">
          <button
            onClick={() => setActiveTab('timer')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'timer' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Clock size={24} />
            <span className="text-xs mt-1">タイマー</span>
          </button>
          <button
            onClick={() => setActiveTab('records')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'records' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <List size={24} />
            <span className="text-xs mt-1">記録</span>
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <BarChart2 size={24} />
            <span className="text-xs mt-1">分析</span>
          </button>
          <button
            onClick={() => setActiveTab('lifestyle')}
            className={`flex flex-col items-center justify-center w-full h-full ${activeTab === 'lifestyle' ? 'text-blue-600' : 'text-gray-400'}`}
          >
            <Sun size={24} />
            <span className="text-xs mt-1">生活</span>
          </button>
        </div>
      </nav>

      {/* Desktop Navigation (Floating or Sidebar could be better, but keeping it simple for now) */}
      <div className="hidden md:block fixed left-0 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-r-xl overflow-hidden border border-gray-100 z-50">
        <div className="flex flex-col">
          <button
            onClick={() => setActiveTab('timer')}
            className={`p-4 hover:bg-gray-50 transition-colors ${activeTab === 'timer' ? 'text-blue-600 border-l-4 border-blue-600' : 'text-gray-400 border-l-4 border-transparent'}`}
            title="タイマー"
          >
            <Clock size={24} />
          </button>
          <button
            onClick={() => setActiveTab('records')}
            className={`p-4 hover:bg-gray-50 transition-colors ${activeTab === 'records' ? 'text-blue-600 border-l-4 border-blue-600' : 'text-gray-400 border-l-4 border-transparent'}`}
            title="記録・履歴"
          >
            <List size={24} />
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`p-4 hover:bg-gray-50 transition-colors ${activeTab === 'dashboard' ? 'text-blue-600 border-l-4 border-blue-600' : 'text-gray-400 border-l-4 border-transparent'}`}
            title="分析・統計"
          >
            <BarChart2 size={24} />
          </button>
          <button
            onClick={() => setActiveTab('lifestyle')}
            className={`p-4 hover:bg-gray-50 transition-colors ${activeTab === 'lifestyle' ? 'text-blue-600 border-l-4 border-blue-600' : 'text-gray-400 border-l-4 border-transparent'}`}
            title="生活習慣"
          >
            <Sun size={24} />
          </button>
        </div>
      </div>

    </div>
  );
}

export default App;
