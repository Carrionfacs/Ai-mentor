import React, { useState } from 'react';
import Card from './common/Card';
import Loader from './common/Loader';
import { recommendElectives } from '../services/geminiService';
import { Course } from '../types';
import ReactMarkdown from 'react-markdown';

interface CareerCompassProps {
  courses: Course[];
}

const CareerCompass: React.FC<CareerCompassProps> = ({ courses }) => {
  const [careerGoal, setCareerGoal] = useState<string>('Work in renewable energy focusing on smart grid technology.');
  const [recommendations, setRecommendations] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleGetRecommendations = async () => {
    if (!careerGoal.trim()) return;
    setLoading(true);
    setRecommendations('');
    const result = await recommendElectives(careerGoal, courses);
    setRecommendations(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="space-y-4">
          <label htmlFor="career-goal" className="block text-lg font-medium text-gray-700 dark:text-gray-200">
            What is your ultimate career goal?
          </label>
          <p className="text-sm text-gray-500 dark:text-gray-400">Be specific! The more detail you provide, the better the AI's recommendations will be.</p>
          <textarea
            id="career-goal"
            rows={3}
            value={careerGoal}
            onChange={(e) => setCareerGoal(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
            placeholder="e.g., Become a data scientist at a top tech company, focusing on natural language processing."
          />
          <button
            onClick={handleGetRecommendations}
            disabled={loading || !careerGoal.trim()}
            className="w-full md:w-auto bg-red-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-800 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-red-500/50"
          >
            {loading ? 'Finding Courses...' : 'Get AI Recommendations'}
          </button>
        </div>
      </Card>

      {loading && (
        <Card>
          <Loader text="Matching electives to your goal..." />
        </Card>
      )}

      {recommendations && (
        <Card title="Your AI-Powered Elective Recommendations">
           <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                <ReactMarkdown>{recommendations}</ReactMarkdown>
            </div>
        </Card>
      )}
    </div>
  );
};

export default CareerCompass;