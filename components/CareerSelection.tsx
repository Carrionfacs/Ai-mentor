import React from 'react';
import { Major } from '../types';
import Card from './common/Card';

type MajorInfo = {
  name: Major;
  icon: React.ReactNode;
  description: string;
};

// Fix: The majors array is already sorted alphabetically.
// The .sort() call was removed because it prevented TypeScript's contextual typing from working correctly,
// which caused the type error.
const majors: MajorInfo[] = [
  {
    name: 'Biological Sciences',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-1.022.547m-2-12l.001-.001M12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>,
    description: 'Explore the science of life, from molecules to ecosystems.'
  },
  {
    name: 'Biotechnology',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-1.022.547m-2-12l.001-.001M12 21a9 9 0 100-18 9 9 0 000 18z" /></svg>,
    description: 'Apply biological principles to develop new technologies.'
  },
  {
    name: 'Business Administration',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
    description: 'Lead organizations, manage teams, and make strategic decisions.',
  },
  {
    name: 'Chemistry',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>,
    description: 'Investigate the properties of matter and create new substances.'
  },
  {
    name: 'Communication',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    description: 'Master the art of conveying messages and connecting people.'
  },
  {
    name: 'Computer Science',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    description: 'Design software, explore AI, and build the future of technology.',
  },
  {
    name: 'Electrical Engineering',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    description: 'Harness electricity for cutting-edge electronics and power systems.',
  },
  {
    name: 'Engineering Management Systems',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 16v-2m0-8v-2m0 4h.01M6 12H4m16 0h-2m-8 8V10a2 2 0 012-2h4a2 2 0 012 2v2m-6 4h.01M18 12h-2m-8-4H8a2 2 0 00-2 2v4a2 2 0 002 2h2m-4-8a2 2 0 012-2h4a2 2 0 012 2" /></svg>,
    description: 'Bridge engineering and management to lead technical projects.'
  },
  {
    name: 'Mechanical Engineering',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    description: 'Design, analyze, and manufacture mechanical systems.',
  },
  {
    name: 'Global Supply Chain Management',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l.536-.536A2 2 0 019.778 3h4.444a2 2 0 011.536.657l.536.536M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    description: 'Manage the flow of goods and services across the globe.'
  },
  {
    name: 'Industrial Engineering',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 14v6m-3-3v3m-3-3v3m-9.04-4.04l.707.707M3 21h18M4 10h16M18 6l-6-4-6 4" /></svg>,
    description: 'Optimize complex processes for efficiency and quality.'
  },
  {
    name: 'Strategic Communication',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.514C18.378 1.902 18.736 2 19 2c.69 0 1.286-.287 1.707-.757A10.025 10.025 0 0122 12c0 5.523-4.477 10-10 10-4.476 0-8.268-2.943-9.543-7a9.97 9.97 0 011.543-3.317z" /></svg>,
    description: 'Craft targeted messages for public relations and marketing.'
  },
];

interface CareerSelectionProps {
  onSelectMajor: (major: Major) => void;
}

const CareerSelection: React.FC<CareerSelectionProps> = ({ onSelectMajor }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="text-center mb-10">
        <svg className="h-16 w-16 text-red-700 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 55.2 55.2"><path fill="currentColor" d="M52.5 39.4L27.6 25.1 2.7 39.4v-25L27.6 0l24.9 14.4zM27.6 55.2L0 39.4v-5.2l27.6 16 27.6-16v5.2z"></path></svg>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-2">Welcome to your A-State AI Mentor</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">To personalize your journey, please select your major at the A-State Querétaro campus.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl w-full">
        {majors.map((major) => (
          <button
            key={major.name}
            onClick={() => onSelectMajor(major.name)}
            className="text-left"
          >
            <Card className="!p-0 h-full transform hover:-translate-y-1 transition-transform duration-300 cursor-pointer">
              <div className="flex flex-col items-center text-center p-6">
                {major.icon}
                <h2 className="text-xl font-bold mt-4 mb-2">{major.name}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{major.description}</p>
              </div>
            </Card>
          </button>
        ))}
      </div>
      <footer className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>This information helps us tailor course planning, career advice, and study materials just for you.</p>
        <p>Powered by Google Gemini</p>
      </footer>
    </div>
  );
};

export default CareerSelection;
