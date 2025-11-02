import React, { useState } from 'react';
import Card from './common/Card';
import Loader from './common/Loader';
import Modal from './common/Modal';
import { generateQuiz } from '../services/geminiService';
import { Course, QuizQuestion } from '../types';

interface StudyGuideProps {
    courses: Course[];
}

const StudyGuide: React.FC<StudyGuideProps> = ({ courses }) => {
    const [isQuizModalOpen, setIsQuizModalOpen] = useState<boolean>(false);
    const [quizTopic, setQuizTopic] = useState<string>('');
    const [quizContent, setQuizContent] = useState<QuizQuestion[] | null>(null);
    const [loadingQuiz, setLoadingQuiz] = useState<boolean>(false);
    const [userAnswers, setUserAnswers] = useState<{[key: number]: string}>({});
    const [showResults, setShowResults] = useState<boolean>(false);

    const handleStartQuiz = async (topic: string) => {
        setQuizTopic(topic);
        setIsQuizModalOpen(true);
        setLoadingQuiz(true);
        setShowResults(false);
        setUserAnswers({});
        const questions = await generateQuiz(topic);
        setQuizContent(questions);
        setLoadingQuiz(false);
    };

    const handleAnswerSelect = (questionIndex: number, answer: string) => {
        setUserAnswers(prev => ({ ...prev, [questionIndex]: answer }));
    };

    const handleSubmitQuiz = () => {
        setShowResults(true);
    };

    const inProgressCourses = courses.filter(c => c.status === 'In Progress');

    const score = quizContent ? Object.entries(userAnswers).reduce((acc, [qIndex, answer]) => {
        return quizContent[parseInt(qIndex)].correctAnswer === answer ? acc + 1 : acc;
    }, 0) : 0;

    return (
        <>
            <div className="space-y-6">
                <Card title="Generate a Quick Quiz">
                    <p className="mb-4 text-gray-600 dark:text-gray-300">Select a subject you're currently studying to generate a short quiz and test your knowledge.</p>
                    <div className="flex flex-wrap gap-4">
                        {inProgressCourses.map(course => (
                            <button
                                key={course.id}
                                onClick={() => handleStartQuiz(course.name)}
                                className="bg-red-100 text-red-800 dark:bg-red-900/70 dark:text-red-200 font-semibold py-2 px-4 rounded-lg hover:bg-red-200 dark:hover:bg-red-800 transition-colors"
                            >
                                Quiz on {course.name}
                            </button>
                        ))}
                    </div>
                </Card>
            </div>

            <Modal isOpen={isQuizModalOpen} onClose={() => setIsQuizModalOpen(false)} title={`Quiz: ${quizTopic}`}>
                {loadingQuiz && <Loader text="Generating your quiz..." />}
                {quizContent && (
                    <div className="space-y-6">
                        {quizContent.map((q, index) => (
                            <div key={index} className={`p-4 rounded-lg ${showResults ? (userAnswers[index] === q.correctAnswer ? 'bg-green-50 dark:bg-green-900/50 border border-green-200' : 'bg-red-50 dark:bg-red-900/50 border border-red-200') : 'bg-gray-50 dark:bg-gray-700/50'}`}>
                                <p className="font-semibold mb-3">{index + 1}. {q.question}</p>
                                <div className="space-y-2">
                                    {q.options.map(option => (
                                        <label key={option} className={`flex items-center space-x-3 p-2 rounded-md cursor-pointer transition-colors ${userAnswers[index] === option ? 'bg-red-100 dark:bg-red-900 ring-2 ring-red-500' : 'hover:bg-gray-100 dark:hover:bg-gray-600'}`}>
                                            <input
                                                type="radio"
                                                name={`question-${index}`}
                                                value={option}
                                                checked={userAnswers[index] === option}
                                                onChange={() => !showResults && handleAnswerSelect(index, option)}
                                                className="form-radio h-4 w-4 text-red-600"
                                                disabled={showResults}
                                            />
                                            <span>{option}</span>
                                            {showResults && option === q.correctAnswer && <span className="text-green-600 font-bold ml-auto">&#10003; Correct</span>}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {!showResults ? (
                            <button onClick={handleSubmitQuiz} className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">Submit Answers</button>
                        ) : (
                            <div className="text-center p-4 bg-red-50 dark:bg-red-900/50 rounded-lg">
                                <h3 className="text-xl font-bold">Quiz Complete!</h3>
                                <p className="text-2xl font-bold my-2">Your Score: {score} / {quizContent.length}</p>
                                <button onClick={() => setIsQuizModalOpen(false)} className="mt-2 bg-gray-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">Close</button>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </>
    );
};

export default StudyGuide;