import React, { useState } from 'react';
import { View, Major } from './types';
import Dashboard from './components/Dashboard';
import SemesterPlanner from './components/SemesterPlanner';
import CareerCompass from './components/CareerCompass';
import StudyGuide from './components/StudyGuide';
import CareerSelection from './components/CareerSelection';
import Header from './components/Header';
import Presentation from './components/Presentation';
import { majorsData } from './mockData';

const App: React.FC = () => {
  const [major, setMajor] = useState<Major | null>(null);
  const [view, setView] = useState<View>('DASHBOARD');
  const [completedTours, setCompletedTours] = useState<Set<View>>(new Set());

  const handleCompleteTour = (tourView: View) => {
    setCompletedTours(prev => new Set(prev).add(tourView));
  };

  const NavItem: React.FC<{
    currentView: View;
    targetView: View;
    setView: (view: View) => void;
    icon: React.ReactNode;
    label: string;
  }> = ({ currentView, targetView, setView, icon, label }) => (
    <button
      onClick={() => setView(targetView)}
      className={`flex items-center space-x-3 p-3 rounded-lg w-full text-left transition-all duration-200 ${
        currentView === targetView
          ? 'bg-red-700 text-white shadow-md'
          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );

  const renderView = () => {
    if (!major) return null;
    const data = majorsData[major];
    const viewTitles: Record<View, string> = {
        DASHBOARD: 'Dashboard',
        PLANNER: 'Semester Planner',
        COMPASS: 'Career Compass',
        STUDY: 'Study Guide',
    };

    const isTourOpen = major ? !completedTours.has(view) : false;

    const CurrentViewComponent = () => {
        switch (view) {
            case 'DASHBOARD': return <Dashboard courses={data.courses} userPreferences={data.userPreferences} />;
            case 'PLANNER': return <SemesterPlanner courses={data.courses} userPreferences={data.userPreferences} />;
            case 'COMPASS': return <CareerCompass courses={data.courses} />;
            case 'STUDY': return <StudyGuide courses={data.courses} />;
            default: return <Dashboard courses={data.courses} userPreferences={data.userPreferences} />;
        }
    };
    
    return (
        <div className="flex-1 flex flex-col relative">
            <Header title={viewTitles[view]} />
            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
                <CurrentViewComponent />
            </main>
            <Presentation 
                view={view}
                isOpen={isTourOpen}
                onClose={() => handleCompleteTour(view)}
            />
        </div>
    )
  };

  if (!major) {
    return <CareerSelection onSelectMajor={setMajor} />;
  }

  return (
    <div className="flex min-h-screen font-sans bg-white dark:bg-gray-800">
      <aside className="w-64 bg-white dark:bg-gray-800 p-4 flex-shrink-0 border-r border-gray-200 dark:border-gray-700 hidden md:flex md:flex-col">
        <div className="flex items-center space-x-3 mb-4 px-2">
           <svg className="h-10 w-10 text-red-700" xmlns="http://www.w.org/2000/svg" viewBox="0 0 55.2 55.2"><path fill="currentColor" d="M52.5 39.4L27.6 25.1 2.7 39.4v-25L27.6 0l24.9 14.4zM27.6 55.2L0 39.4v-5.2l27.6 16 27.6-16v5.2z"></path></svg>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">A-State Mentor</h1>
        </div>
        <div className="mb-6 border-t border-gray-200 dark:border-gray-700 pt-4 mt-4 px-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">Major Program:</p>
            <p className="font-semibold text-gray-800 dark:text-white">{major}</p>
        </div>
        <nav className="space-y-2 flex-1">
          <NavItem currentView={view} targetView="DASHBOARD" setView={setView} label="Dashboard" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>} />
          <NavItem currentView={view} targetView="PLANNER" setView={setView} label="Semester Planner" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} />
          <NavItem currentView={view} targetView="COMPASS" setView={setView} label="Career Compass" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10h6" /></svg>} />
          <NavItem currentView={view} targetView="STUDY" setView={setView} label="Study Guide" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.498h18" /></svg>} />
        </nav>
      </aside>
      {renderView()}
    </div>
  );
};

export default App;
