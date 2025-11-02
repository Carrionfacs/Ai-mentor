import { GoogleGenAI, Type } from "@google/genai";
import { Course, UserPreferences } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateSemesterPlan = async (courses: Course[], preferences: UserPreferences): Promise<string> => {
    const remainingCourses = courses.filter(c => c.status === 'Remaining');
    const courseInfo = remainingCourses.map(c => {
        const prereqs = c.prerequisites.length > 0 ? `(Prerequisites: ${c.prerequisites.map(pId => courses.find(pre => pre.id === pId)?.code || pId).join(', ')})` : '';
        return `- ${c.code} ${c.name} (${c.credits} credits, difficulty: ${c.difficulty}/5, type: ${c.type}) ${prereqs}`;
    }).join('\n');
    
    const prompt = `
        You are an expert academic advisor AI with access to the university course catalog. A student needs an optimized semester plan to graduate.

        Crucially, you must respect all course prerequisites. A course cannot be scheduled in a semester unless all of its prerequisites have been completed in a prior semester.

        Here is the student's information:

        **Remaining Courses (with type):**
        ${courseInfo}

        **Student Preferences:**
        - Target GPA: ${preferences.gpaGoal}
        - Maximum weekly study hours: ${preferences.maxWeeklyHours}
        - Stress Tolerance: ${preferences.stressTolerance}/5 (1 is low, 5 is high)

        **Task:**
        Create an optimal, balanced, semester-by-semester plan for the student to complete their degree.
        1.  Group the remaining courses into semesters.
        2.  For each semester, list the courses, total credits, and an estimated study commitment.
        3.  **Crucially, within each semester, create separate sub-headings for "Core Courses" and "Electives" to distinguish them clearly.**
        4.  **When suggesting an elective, recommend a specific one from the available list that aligns well with the core courses of that semester or typical career paths for this major. Provide a one-sentence justification for your recommendation.**
        5.  Provide a brief justification for the overall semester's course combination, considering course difficulty, credit load, prerequisites, and the student's preferences.
        6.  Ensure the plan is logical and all prerequisites are met before a course is taken.
        7.  Structure the output clearly with headings for each semester. Use markdown for formatting.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating semester plan:", error);
        return "Sorry, I couldn't generate a plan right now. Please try again later.";
    }
};

export const recommendElectives = async (careerGoal: string, allCourses: Course[]): Promise<string> => {
    const electives = allCourses.filter(c => c.type === 'Elective' && c.status === 'Remaining');
    const electiveList = electives.map(e => `- ${e.code} ${e.name}: ${e.description}`).join('\n');

    const prompt = `
        You are an AI career counselor with deep knowledge of how academic courses translate to professional skills. A student's career goal is: "${careerGoal}".
        
        Here is a list of available elective courses with their descriptions:
        ${electiveList}

        Analyze the student's goal and the provided course descriptions. Recommend the top 3 electives that best align with their ambition. 
        
        For each recommendation:
        1. State the course code and name.
        2. Provide a detailed, compelling explanation of *how* this course will help them build relevant skills and knowledge for their desired career path. Be specific.
        3. Explain why it's a better choice than other available options for this specific goal.

        Format the response using markdown, with a heading for each recommended course.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error recommending electives:", error);
        return "Sorry, I couldn't provide recommendations right now. Please try again later.";
    }
};

export const generateQuiz = async (topic: string) => {
    const prompt = `Create a multiple-choice quiz with 3 questions on the topic of "${topic}". The questions should test fundamental concepts. Provide one correct answer and three plausible incorrect answers for each question.`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        question: { type: Type.STRING },
                        options: { type: Type.ARRAY, items: { type: Type.STRING } },
                        correctAnswer: { type: Type.STRING },
                      },
                      required: ["question", "options", "correctAnswer"],
                    },
                },
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);

    } catch (error) {
        console.error("Error generating quiz:", error);
        return null;
    }
};

export const predictPerformance = async (courses: Course[], preferences: UserPreferences): Promise<string> => {
    const inProgressCourses = courses.filter(c => c.status === 'In Progress');
    const takenCourses = courses.filter(c => c.status === 'Taken');
    const totalPoints = takenCourses.reduce((acc, c) => {
        const gradePoints = {'A': 4, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0 };
        return acc + ((gradePoints[c.grade as keyof typeof gradePoints] || 0) * c.credits);
    }, 0);
    const totalCredits = takenCourses.reduce((acc, c) => acc + c.credits, 0);
    const currentGpa = totalCredits > 0 ? (totalPoints / totalCredits) : 4.0;

    const courseGrades = inProgressCourses.map(c => `- ${c.code} ${c.name}: Current Grade: ${c.grade || 'Not specified'}`).join('\n');

    const prompt = `
        You are an AI academic performance analyst. A student has the following status:

        - Current Cumulative GPA: ${currentGpa.toFixed(2)}
        - Target GPA for this semester: ${preferences.gpaGoal}
        - Courses this semester with current grades:
        ${courseGrades}
        - Stated study hours per week: ${preferences.maxWeeklyHours}

        Analyze this data. 
        1.  Provide a "Current Trajectory" prediction. Is the student on track to meet their target GPA for the semester based on their current grades? Provide a brief quantitative analysis.
        2.  Based on the trajectory, provide either an "Early Alert" or a "Recommendation".
            - If they are off track or at risk, the "Early Alert" should provide a concise, actionable suggestion for improvement, possibly focusing on a specific difficult course.
            - If they are on track, the "Recommendation" should offer advice for maintaining momentum or excelling further.
        
        Format the output using markdown with "Current Trajectory" and either "Early Alert" or "Recommendation" as headings. Be encouraging but realistic.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error predicting performance:", error);
        return "Sorry, I couldn't analyze the performance right now. Please try again later.";
    }
};