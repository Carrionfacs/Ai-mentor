import React, { useState, useEffect } from 'react';
import { View } from '../types';
import Card from './common/Card';

interface PresentationProps {
    isOpen: boolean;
    onClose: () => void;
    view: View;
}

interface TourStep {
  title: string;
  content: string;
}

const tourData: Record<View, TourStep[]> = {
  DASHBOARD: [
    { title: "Welcome to the Dashboard", content: "This is your mission control for academic success, giving you a live look at your progress." },
    { title: "Key Statistics", content: "At a glance, track your current GPA and completed credits. Your target GPA is always visible to keep you focused." },
    { title: "AI Performance Prediction", content: "Here's the magic. Our AI analyzes your current grades and predicts your trajectory, offering an 'Early Alert' if you're falling behind or a 'Recommendation' to keep up the great work." },
    { title: "Stay Organized", content: "You can also see your current courses and access important campus resources directly from here. Now, explore the other sections!" },
  ],
  PLANNER: [
    { title: "Welcome to the Semester Planner", content: "This is where you'll build your roadmap to graduation. The AI will help you create the most efficient plan." },
    { title: "Step 1: Update Course Status", content: "First, review the course list and mark each one as 'Taken', 'In Progress', or 'Remaining'. This gives the AI the information it needs to start planning." },
    { title: "Step 2: Review Prerequisites", content: "The AI knows the official course prerequisites, but you can edit them here if needed. This ensures your plan is 100% accurate for you." },
    { title: "Step 3: Generate Your Plan", content: "Click the 'Generate My Graduation Plan' button. The AI will create a balanced, semester-by-semester schedule that respects prerequisites and your personal preferences for a smooth journey to your degree." },
  ],
  COMPASS: [
    { title: "Welcome to the Career Compass", content: "Turn your academic choices into career advantages. This tool helps you select the electives that best align with your professional goals." },
    { title: "Define Your Goal", content: "In the text box, describe your dream career. Be as specific as possible! For example, instead of 'work with computers,' try 'become a machine learning engineer specializing in natural language processing.'" },
    { title: "Get AI Recommendations", content: "The AI will analyze your goal and compare it against the available elective courses. It will then recommend the top 3 courses that will give you the most relevant skills and knowledge, explaining its reasoning for each one." },
  ],
  STUDY: [
    { title: "Welcome to the Study Guide", content: "Reinforce what you're learning in class with quick, AI-generated practice quizzes." },
    { title: "Select a Topic", content: "Choose any of your 'In Progress' courses to generate a quiz on that subject. It's a great way to check your understanding." },
    { title: "Test Your Knowledge", content: "The AI will create a short multiple-choice quiz with questions covering key concepts from the course. Answer them to the best of your ability." },
    { title: "Get Instant Feedback", content: "Once you submit, you'll see your score and which questions you got right or wrong. Use this feedback to identify areas where you need to focus your studying. Good luck!" },
  ],
};

const Presentation: React.FC<PresentationProps> = ({ isOpen, onClose, view }) => {
    const [step, setStep] = useState(0);
    const tourSteps = tourData[view];

    useEffect(() => {
        setStep(0);
    }, [view]);
    
    if (!isOpen || !tourSteps) return null;

    const currentStep = tourSteps[step];
    const isLastStep = step === tourSteps.length - 1;

    const handleNext = () => {
        if (!isLastStep) {
            setStep(s => s + 1);
        } else {
            onClose();
        }
    };
    
    const handleBack = () => {
        if (step > 0) {
            setStep(s => s - 1);
        }
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4 animate-fade-in">
            <Card className="w-full max-w-md relative !shadow-2xl transform animate-scale-in">
                <div className="p-6 text-center">
                    <h2 className="text-2xl font-bold text-red-700 dark:text-red-500 mb-3">{currentStep.title}</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">{currentStep.content}</p>
                    
                    <div className="flex items-center justify-center space-x-2 mb-6">
                        {tourSteps.map((_, index) => (
                             <div key={index} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === step ? 'bg-red-700 w-6' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
                        ))}
                    </div>

                    <div className="flex justify-between items-center">
                        <button 
                            onClick={handleBack}
                            disabled={step === 0}
                            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                           Back
                        </button>
                         <button 
                            onClick={handleNext}
                            className="px-6 py-2 rounded-lg text-sm font-medium text-white bg-red-700 hover:bg-red-800 transition-colors"
                        >
                            {isLastStep ? 'Finish Tour' : 'Next'}
                        </button>
                    </div>
                </div>
                 <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </Card>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scale-in {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
                .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
            `}</style>
        </div>
    );
};

export default Presentation;
