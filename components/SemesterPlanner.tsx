

import React, { useState, useEffect, useRef } from 'react';
import Card from './common/Card';
import Loader from './common/Loader';
import Modal from './common/Modal';
import { generateSemesterPlan } from '../services/geminiService';
import { Course, UserPreferences } from '../types';
import ReactMarkdown from 'react-markdown';

interface PrerequisiteEditorModalProps {
    isOpen: boolean;
    onClose: () => void;
    course: Course;
    allCourses: Course[];
    onSave: (courseId: string, newPrerequisites: string[]) => void;
}

const PrerequisiteEditorModal: React.FC<PrerequisiteEditorModalProps> = ({ isOpen, onClose, course, allCourses, onSave }) => {
    const [selectedPrereqs, setSelectedPrereqs] = useState<string[]>(course.prerequisites);

    useEffect(() => {
        setSelectedPrereqs(course.prerequisites);
    }, [course]);

    const handleTogglePrereq = (prereqId: string) => {
        setSelectedPrereqs(prev =>
            prev.includes(prereqId) ? prev.filter(id => id !== prereqId) : [...prev, prereqId]
        );
    };

    const handleSave = () => {
        onSave(course.id, selectedPrereqs);
        onClose();
    };
    
    const potentialPrerequisites = allCourses.filter(c => c.id !== course.id);

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={`Edit Prerequisites for ${course.code}`}>
            <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300">Select the courses that must be completed before taking {course.name}.</p>
                <div className="max-h-64 overflow-y-auto space-y-2 border dark:border-gray-600 rounded-md p-2">
                    {potentialPrerequisites.map(p => (
                        <label key={p.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={selectedPrereqs.includes(p.id)}
                                onChange={() => handleTogglePrereq(p.id)}
                                className="form-checkbox h-5 w-5 text-red-600 rounded focus:ring-red-500"
                            />
                            <span>
                                <span className="font-semibold">{p.code}</span> - {p.name}
                            </span>
                        </label>
                    ))}
                </div>
                <div className="flex justify-end space-x-3 pt-4">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg text-gray-700 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500 transition-colors">Cancel</button>
                    <button onClick={handleSave} className="px-4 py-2 rounded-lg text-white bg-red-700 hover:bg-red-800 transition-colors">Save Changes</button>
                </div>
            </div>
        </Modal>
    );
};

interface SemesterPlannerProps {
  courses: Course[];
  userPreferences: UserPreferences;
}

const CourseStatusItem: React.FC<{ course: Course; onStatusChange: (courseId: string, status: Course['status']) => void; }> = ({ course, onStatusChange }) => (
    <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
            <p className="font-bold text-gray-800 dark:text-white">{course.code} - {course.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{course.credits} Credits | {course.type}</p>
        </div>
        <select
            value={course.status}
            onChange={(e) => onStatusChange(course.id, e.target.value as Course['status'])}
            className="mt-2 sm:mt-0 sm:ml-4 p-2 border border-gray-300 rounded-lg dark:bg-gray-600 dark:border-gray-500 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
            aria-label={`Status for ${course.name}`}
        >
            <option value="Remaining">Remaining</option>
            <option value="In Progress">In Progress</option>
            <option value="Taken">Taken</option>
        </select>
    </div>
);

const SemesterPlanner: React.FC<SemesterPlannerProps> = ({ courses, userPreferences }) => {
  const [plan, setPlan] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [editableCourses, setEditableCourses] = useState<Course[]>(courses);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const coreDetailsRef = useRef<HTMLDetailsElement>(null);
  const optativeDetailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
      setEditableCourses(courses);
  }, [courses]);
  
  useEffect(() => {
    if (searchTerm) {
      if (coreDetailsRef.current) coreDetailsRef.current.open = true;
      if (optativeDetailsRef.current) optativeDetailsRef.current.open = true;
    }
  }, [searchTerm]);

  const handleSavePrerequisites = (courseId: string, newPrerequisites: string[]) => {
      setEditableCourses(prevCourses =>
          prevCourses.map(course =>
              course.id === courseId ? { ...course, prerequisites: newPrerequisites } : course
          )
      );
      setEditingCourse(null);
  };
  
  const handleStatusChange = (courseId: string, newStatus: Course['status']) => {
    setEditableCourses(prevCourses =>
        prevCourses.map(course =>
            course.id === courseId ? { ...course, status: newStatus } : course
        )
    );
  };

  const handleGeneratePlan = async () => {
    setLoading(true);
    setPlan('');
    const result = await generateSemesterPlan(editableCourses, userPreferences);
    setPlan(result);
    setLoading(false);
  };

  const getCourseCodeById = (id: string) => editableCourses.find(c => c.id === id)?.code || 'Unknown';

  const remainingCourses = editableCourses.filter(c => c.status === 'Remaining');
  
  const filteredSortedCourses = editableCourses
    .slice()
    .sort((a, b) => a.code.localeCompare(b.code))
    .filter(course =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const mainCourses = filteredSortedCourses.filter(c => c.type !== 'Elective');
  const optativeCourses = filteredSortedCourses.filter(c => c.type === 'Elective');


  return (
    <>
      <div className="space-y-6">
        <Card>
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Your AI-Powered Semester Planner</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Based on your remaining courses and personal preferences, our AI can generate an optimized semester-by-semester plan to help you graduate efficiently. It will balance your workload, respect prerequisites, and align with your goals.
            </p>
             <p className="text-sm text-gray-500 dark:text-gray-400">First, update the status of all your courses below. Then, you can review and edit course prerequisites before generating your plan.</p>
          </div>
        </Card>
        
        <Card title="Update Course Status & Find Courses">
             <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
                Use the search bar to find any course in your curriculum. Then, mark each course as 'Taken', 'In Progress', or 'Remaining'. Your selections here will determine which courses are included in your generated plan.
            </p>
            <div className="relative mb-6">
                 <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                </span>
                <input
                    type="text"
                    placeholder="Search by course code or name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-2 pl-10 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                    aria-label="Search for a course"
                />
            </div>
            
            <details ref={coreDetailsRef} open className="group">
                <summary className="flex justify-between items-center font-semibold text-lg cursor-pointer list-none py-2 text-gray-700 dark:text-gray-200">
                    Core & General Education
                    <svg className="w-5 h-5 transform transition-transform duration-200 group-open:rotate-180 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </summary>
                <div className="space-y-3 mt-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                    {mainCourses.length > 0 ? (
                        mainCourses.map(course => <CourseStatusItem key={course.id} course={course} onStatusChange={handleStatusChange} />)
                    ) : (
                        <p className="text-center text-gray-500 dark:text-gray-400 py-4">No matching core or general education courses found.</p>
                    )}
                </div>
            </details>

            <div className="mt-4">
                 <details ref={optativeDetailsRef} open className="group">
                    <summary className="flex justify-between items-center font-semibold text-lg cursor-pointer list-none py-2 text-gray-700 dark:text-gray-200">
                        Optative Courses
                        <svg className="w-5 h-5 transform transition-transform duration-200 group-open:rotate-180 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                    </summary>
                    <div className="space-y-3 mt-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                         {optativeCourses.length > 0 ? (
                            optativeCourses.map(course => <CourseStatusItem key={course.id} course={course} onStatusChange={handleStatusChange} />)
                        ) : (
                            <p className="text-center text-gray-500 dark:text-gray-400 py-4">No matching optative courses found.</p>
                        )}
                    </div>
                </details>
            </div>
        </Card>

        <Card title="Review Course Prerequisites">
          <div className="space-y-3">
            {remainingCourses.length > 0 ? remainingCourses.map(course => (
              <div key={course.id} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-bold text-gray-800 dark:text-white">{course.code} - {course.name}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Prerequisites:</span>
                      {course.prerequisites.length > 0 ? (
                          course.prerequisites.map(prereqId => (
                              <span key={prereqId} className="bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded-full dark:bg-red-900 dark:text-red-200">
                                  {getCourseCodeById(prereqId)}
                              </span>
                          ))
                      ) : (
                          <span className="text-sm text-gray-500 dark:text-gray-400 italic">None</span>
                      )}
                  </div>
                </div>
                <button 
                  onClick={() => setEditingCourse(course)}
                  className="mt-2 sm:mt-0 sm:ml-4 text-sm font-medium text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors self-start sm:self-center"
                >
                  Edit
                </button>
              </div>
            )) : (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">No remaining courses to plan. Update course statuses above if this is incorrect.</p>
            )}
          </div>
        </Card>

        <Card>
            <div className="flex justify-center">
                <button
                    onClick={handleGeneratePlan}
                    disabled={loading}
                    className="w-full md:w-auto bg-red-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-800 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-red-500/50"
                >
                    {loading ? 'Generating Your Plan...' : 'Generate My Graduation Plan'}
                </button>
            </div>
        </Card>

        {loading && (
          <Card>
            <Loader text="Building your semester plan..." />
          </Card>
        )}

        {plan && (
          <Card title="Your Recommended Semester Plan">
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
              <ReactMarkdown>{plan}</ReactMarkdown>
            </div>
          </Card>
        )}
      </div>
      
      {editingCourse && (
          <PrerequisiteEditorModal
              isOpen={!!editingCourse}
              onClose={() => setEditingCourse(null)}
              course={editingCourse}
              allCourses={editableCourses}
              onSave={handleSavePrerequisites}
          />
      )}
    </>
  );
};

export default SemesterPlanner;
