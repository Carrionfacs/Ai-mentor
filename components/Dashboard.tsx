import React, { useState, useEffect } from 'react';
import Card from './common/Card';
import Loader from './common/Loader';
import { predictPerformance } from '../services/geminiService';
import { Course, UserPreferences } from '../types';
import ReactMarkdown from 'react-markdown';

interface DashboardProps {
  courses: Course[];
  userPreferences: UserPreferences;
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode;}> = ({ title, value, icon }) => (
    <Card className="!p-0">
        <div className="flex items-center p-5">
            <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/50 mr-4">
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{value}</p>
            </div>
        </div>
    </Card>
);

const Dashboard: React.FC<DashboardProps> = ({ courses, userPreferences }) => {
  const [prediction, setPrediction] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPrediction = async () => {
      setLoading(true);
      const result = await predictPerformance(courses, userPreferences);
      setPrediction(result);
      setLoading(false);
    };
    fetchPrediction();
  }, [courses, userPreferences]);

  const inProgressCourses = courses.filter(c => c.status === 'In Progress');
  const takenCourses = courses.filter(c => c.status === 'Taken');
  
  const totalPoints = takenCourses.reduce((acc, c) => {
      const gradePoints: { [key: string]: number } = {'A': 4, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0 };
      return acc + ((gradePoints[c.grade as string] || 0) * c.credits);
  }, 0);

  const completedCredits = takenCourses.reduce((acc, c) => acc + c.credits, 0);
  const totalDegreeCredits = 120;
  const currentGpa = completedCredits > 0 ? (totalPoints / completedCredits).toFixed(2) : "N/A";

  const campusResources = [
    { name: "A-State Pack Dashboard", link: "https://pack.astate.edu/dashboard" },
    { name: "Academic Calendar", link: "#" },
    { name: "Library", link: "#" },
    { name: "Advising Center", link: "#" },
    { name: "Student Financial Services", link: "#" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Current GPA" value={currentGpa} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 16v-2m0-8v-2m0 4h.01M6 12H4m16 0h-2m-8 8v-2m0-4h.01M6 12H4m16 0h-2" /></svg>} />
        <StatCard title="Credits Completed" value={`${completedCredits} / ${totalDegreeCredits}`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422A12.083 12.083 0 0121 18c0 1.816-.988 3.39-2.474 4.254" /><path d="M12 14L5.84 10.578A12.083 12.083 0 003 18c0 1.816.988 3.39 2.474 4.254" /><path d="M12 21.75c-3.13-.9-5.474-2.438-5.474-4.254 0-1.28.918-2.44 2.316-3.234" /><path d="M12 21.75c3.13-.9 5.474-2.438 5.474-4.254 0-1.28-.918-2.44-2.316-3.234" /></svg>} />
        <StatCard title="Target GPA" value={userPreferences.gpaGoal.toFixed(2)} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 19v-8.93a2 2 0 01.89-1.664l7.45-4.47a2 2 0 012.12 0l7.45 4.47A2 2 0 0121 10.07V19M3 19c0 1.105 2.686 2 6 2s6-.895 6-2M3 19c0-1.105 2.686-2 6-2s6 .895 6 2m6-2v2m-6-4v4m-6-4v4" /></svg>} />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <Card title="Performance Prediction & Alerts">
              {loading ? (
                <Loader text="Analyzing performance..." />
              ) : (
                <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                    <ReactMarkdown>{prediction}</ReactMarkdown>
                </div>
              )}
            </Card>
        </div>

        <div className="space-y-6">
            <Card title="Courses In Progress" className="!p-0">
              <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                {inProgressCourses.map(course => (
                  <li key={course.id} className="flex justify-between items-center p-4">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">{course.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{course.credits} Credits</p>
                    </div>
                    <span className="font-bold text-lg px-3 py-1 rounded-md text-center min-w-[50px]">{course.grade}</span>
                  </li>
                ))}
              </ul>
            </Card>

             <Card title="Campus Resources">
                 <ul className="space-y-2">
                     {campusResources.map(resource => (
                         <li key={resource.name}>
                            <a href={resource.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                                <span>{resource.name}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                            </a>
                         </li>
                     ))}
                 </ul>
             </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;