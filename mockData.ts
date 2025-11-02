import { Course, UserPreferences, Major } from './types';

type MajorData = {
    [key in Major]: {
        userPreferences: UserPreferences;
        courses: Course[];
    }
}

export const majorsData: MajorData = {
  "Computer Science": {
    userPreferences: {
        gpaGoal: 3.8,
        maxWeeklyHours: 40,
        stressTolerance: 4,
    },
    courses: [
        // Taken
        { id: 'cs101', code: 'CS 1103', name: 'Intro to Computer Science', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'A', description: 'Fundamental concepts of programming and computer science.', prerequisites: [] },
        { id: 'ma101', code: 'MATH 2204', name: 'Calculus I', credits: 4, type: 'Core', difficulty: 3, status: 'Taken', grade: 'B', description: 'Differential calculus, limits, and continuity.', prerequisites: [] },
        { id: 'en101', code: 'ENG 1003', name: 'Freshman English I', credits: 3, type: 'General Education', difficulty: 1, status: 'Taken', grade: 'A', description: 'Introduction to college-level writing and critical reading.', prerequisites: [] },
        { id: 'ph101', code: 'PHIL 1103', name: 'Intro to Philosophy', credits: 3, type: 'General Education', difficulty: 2, status: 'Taken', grade: 'A-', description: 'A survey of major philosophical questions.', prerequisites: [] },

        // In Progress
        { id: 'cs201', code: 'CS 2114', name: 'Data Structures & Algorithms I', credits: 4, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'B', description: 'Study of fundamental data structures, including lists, stacks, queues, and trees.', prerequisites: ['cs101'] },
        { id: 'ma201', code: 'MATH 2214', name: 'Calculus II', credits: 4, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'C+', description: 'Integral calculus, sequences, and series.', prerequisites: ['ma101'] },
        { id: 'phy201', code: 'PHYS 2054', name: 'University Physics I', credits: 4, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'B+', description: 'Mechanics, heat, and sound.', prerequisites: ['ma101'] },
        { id: 'sp101', code: 'COMS 1203', name: 'Oral Communication', credits: 3, type: 'General Education', difficulty: 2, status: 'In Progress', grade: 'A', description: 'Practice in public speaking and listening.', prerequisites: [] },

        // Remaining
        { id: 'cs301', code: 'CS 3124', name: 'Data Structures & Algorithms II', credits: 4, type: 'Core', difficulty: 5, status: 'Remaining', description: 'Advanced data structures and algorithm analysis, including graphs and hashing.', prerequisites: ['cs201'] },
        { id: 'cs350', code: 'CS 3204', name: 'Operating Systems', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Principles of operating systems, including process management, memory management, and file systems.', prerequisites: ['cs301'] },
        { id: 'cs401', code: 'CS 4803', name: 'Software Engineering', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Techniques for the specification, design, and implementation of large software systems.', prerequisites: ['cs301'] },
        { id: 'cs499', code: 'CS 4853', name: 'Senior Project', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'A capstone project demonstrating comprehensive knowledge.', prerequisites: ['cs401'] },
        { id: 'ma301', code: 'MATH 3253', name: 'Linear Algebra', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Matrices, vector spaces, and linear transformations.', prerequisites: ['ma201'] },
        { id: 'cs420', code: 'CS 4613', name: 'Artificial Intelligence', credits: 3, type: 'Elective', difficulty: 4, status: 'Remaining', description: 'Fundamental concepts of AI, including search, knowledge representation, and machine learning.', prerequisites: ['cs301'] },
        { id: 'cs435', code: 'CS 4353', name: 'Computer Graphics', credits: 3, type: 'Elective', difficulty: 3, status: 'Remaining', description: '2D and 3D computer graphics, rendering, and animation.', prerequisites: ['cs301', 'ma301'] },
        { id: 'ee300', code: 'CS 2204', name: 'Computer Organization', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Introduction to digital logic, computer architecture and assembly language.', prerequisites: ['cs101'] },
        { id: 'cs455', code: 'CS 4623', name: 'Machine Learning', credits: 3, type: 'Elective', difficulty: 5, status: 'Remaining', description: 'Theory and practice of machine learning algorithms.', prerequisites: ['cs420'] },
        { id: 'env210', code: 'BIO 2013', name: 'Intro to Environmental Science', credits: 3, type: 'Elective', difficulty: 2, status: 'Remaining', description: 'Examines ecological principles and the impact of human activities on the environment.', prerequisites: [] },
    ]
  },
  "Business Administration": {
    userPreferences: {
        gpaGoal: 3.5,
        maxWeeklyHours: 30,
        stressTolerance: 3,
    },
    courses: [
        { id: 'acct200', code: 'ACCT 2033', name: 'Intro to Financial Accounting', credits: 3, type: 'Core', difficulty: 3, status: 'Taken', grade: 'B', description: 'Basic principles of financial accounting.', prerequisites: [] },
        { id: 'econ200', code: 'ECON 2313', name: 'Principles of Macroeconomics', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'A', description: 'Study of the economy as a whole.', prerequisites: [] },
        { id: 'mktg300', code: 'MKTG 3013', name: 'Marketing Principles', credits: 3, type: 'Core', difficulty: 2, status: 'In Progress', grade: 'A-', description: 'Introduction to marketing concepts.', prerequisites: [] },
        { id: 'mgmt300', code: 'MGMT 3123', name: 'Principles of Management', credits: 3, type: 'Core', difficulty: 2, status: 'In Progress', grade: 'B', description: 'Functions of management.', prerequisites: [] },
        { id: 'fina300', code: 'FIN 3713', name: 'Business Finance', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Financial management and decision making.', prerequisites: ['acct200'] },
        { id: 'mgmt400', code: 'MGMT 4813', name: 'Strategic Management', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Capstone course in business strategy.', prerequisites: ['mgmt300', 'fina300'] },
        { id: 'bcom200', code: 'BCOM 2563', name: 'Business Communication', credits: 3, type: 'Elective', difficulty: 2, status: 'Remaining', description: 'Written and oral communication skills for business.', prerequisites: [] },
    ]
  },
  "Electrical Engineering": {
    userPreferences: {
        gpaGoal: 3.6,
        maxWeeklyHours: 40,
        stressTolerance: 5,
    },
    courses: [
        // Taken
        { id: 'ma101', code: 'MATH 2204', name: 'Calculus I', credits: 4, type: 'Core', difficulty: 3, status: 'Taken', grade: 'A', description: 'Differential calculus, limits, and continuity.', prerequisites: [] },
        { id: 'ph201', code: 'PHYS 2054', name: 'University Physics I', credits: 4, type: 'Core', difficulty: 3, status: 'Taken', grade: 'A', description: 'Mechanics, heat, and sound.', prerequisites: ['ma101'] },
        { id: 'cs101', code: 'CS 1103', name: 'Intro to Computer Science', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'A-', description: 'Fundamental concepts of programming, typically in Python or C++.', prerequisites: [] },
        
        // In Progress
        { id: 'ee211', code: 'EE 2113', name: 'Circuit Analysis I', credits: 3, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'B', description: 'Introduction to DC and AC circuit analysis.', prerequisites: ['ph201'] },
        { id: 'ma201', code: 'MATH 2214', name: 'Calculus II', credits: 4, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'B', description: 'Integral calculus, sequences, and series.', prerequisites: ['ma101'] },
        { id: 'ph202', code: 'PHYS 2064', name: 'University Physics II', credits: 4, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'B+', description: 'Electricity, magnetism, and optics.', prerequisites: ['ph201', 'ma201'] },

        // Remaining
        { id: 'ee212', code: 'EE 2123', name: 'Circuit Analysis II', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Advanced AC analysis, transients, and frequency response.', prerequisites: ['ee211'] },
        { id: 'ee313', code: 'EE 3133', name: 'Digital Logic Design', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Boolean algebra, combinational and sequential logic circuits.', prerequisites: ['cs101'] },
        { id: 'ee322', code: 'EE 3223', name: 'Signals and Systems', credits: 3, type: 'Core', difficulty: 5, status: 'Remaining', description: 'Analysis of continuous and discrete-time signals and systems.', prerequisites: ['ee212'] },
        { id: 'ee331', code: 'EE 3313', name: 'Microelectronics I', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Semiconductor devices and basic electronic circuits.', prerequisites: ['ee212'] },
        { id: 'ee341', code: 'EE 3413', name: 'Electromagnetics', credits: 3, type: 'Core', difficulty: 5, status: 'Remaining', description: 'Maxwell\'s equations and electromagnetic wave propagation.', prerequisites: ['ph202'] },
        { id: 'ee499', code: 'EE 4913', name: 'Senior Design Project', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Capstone design project in electrical engineering.', prerequisites: ['ee331'] },
    ]
  },
  "Mechanical Engineering": {
    userPreferences: {
        gpaGoal: 3.5,
        maxWeeklyHours: 42,
        stressTolerance: 4,
    },
    courses: [
        // Taken
        { id: 'engr100', code: 'ENGR 1001', name: 'Intro to Engineering', credits: 1, type: 'Core', difficulty: 1, status: 'Taken', grade: 'A', description: 'Introduction to the engineering profession.', prerequisites: [] },
        { id: 'ma101', code: 'MATH 2204', name: 'Calculus I', credits: 4, type: 'Core', difficulty: 3, status: 'Taken', grade: 'B+', description: 'Differential calculus, limits, and continuity.', prerequisites: [] },
        { id: 'ch101', code: 'CHEM 1013', name: 'University Chemistry I', credits: 3, type: 'Core', difficulty: 3, status: 'Taken', grade: 'B', description: 'Fundamental principles of chemistry.', prerequisites: [] },

        // In Progress
        { id: 'engr240', code: 'ENGR 2403', name: 'Statics', credits: 3, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'B', description: 'Analysis of forces on bodies in equilibrium.', prerequisites: ['ph201'] },
        { id: 'ma201', code: 'MATH 2214', name: 'Calculus II', credits: 4, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'C+', description: 'Integral calculus, sequences, and series.', prerequisites: ['ma101'] },
        { id: 'ph201', code: 'PHYS 2054', name: 'University Physics I', credits: 4, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'B', description: 'Mechanics, heat, and sound.', prerequisites: ['ma101'] },

        // Remaining
        { id: 'engr341', code: 'ENGR 3413', name: 'Dynamics', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Kinematics and kinetics of particles and rigid bodies.', prerequisites: ['engr240'] },
        { id: 'engr342', code: 'ENGR 3423', name: 'Mechanics of Materials', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Stress, strain, and deformation of solid bodies.', prerequisites: ['engr240'] },
        { id: 'me361', code: 'ME 3613', name: 'Thermodynamics I', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Energy, heat, work, and properties of substances.', prerequisites: ['ma201', 'ph201'] },
        { id: 'me363', code: 'ME 3633', name: 'Fluid Mechanics', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Properties of fluids and their behavior at rest and in motion.', prerequisites: ['engr341'] },
        { id: 'me480', code: 'ME 4803', name: 'Machine Design', credits: 3, type: 'Core', difficulty: 5, status: 'Remaining', description: 'Design and analysis of machine components.', prerequisites: ['engr342'] },
        { id: 'me482', code: 'ME 4823', name: 'Heat Transfer', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Conduction, convection, and radiation heat transfer.', prerequisites: ['me361'] },
    ]
  },
  "Biological Sciences": {
    userPreferences: { gpaGoal: 3.7, maxWeeklyHours: 35, stressTolerance: 3 },
    courses: [
      { id: 'bio101', code: 'BIO 1303', name: 'Biology of Animals', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'A', description: 'An introduction to the diversity, structure, and function of animals.', prerequisites: [] },
      { id: 'chem101', code: 'CHEM 1013', name: 'University Chemistry I', credits: 3, type: 'Core', difficulty: 3, status: 'Taken', grade: 'B', description: 'Fundamental principles of chemistry.', prerequisites: [] },
      { id: 'bio201', code: 'BIO 2013', name: 'Biology of Plants', credits: 3, type: 'Core', difficulty: 2, status: 'In Progress', grade: 'A-', description: 'A study of the plant kingdom, including their structure, function, and classification.', prerequisites: ['bio101'] },
      { id: 'chem102', code: 'CHEM 1023', name: 'University Chemistry II', credits: 3, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'B+', description: 'Continuation of Chemistry I, covering topics like thermodynamics and kinetics.', prerequisites: ['chem101'] },
      { id: 'genetics', code: 'BIO 3103', name: 'Genetics', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Principles of heredity and variation in living organisms.', prerequisites: ['bio201', 'chem102'] },
      { id: 'ecology', code: 'BIO 3303', name: 'Ecology', credits: 4, type: 'Core', difficulty: 3, status: 'Remaining', description: 'A study of the interactions between organisms and their environment.', prerequisites: ['bio201'] },
    ]
  },
  "Biotechnology": {
    userPreferences: { gpaGoal: 3.8, maxWeeklyHours: 40, stressTolerance: 4 },
    courses: [
      { id: 'biot101', code: 'BIOT 1003', name: 'Intro to Biotechnology', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'A', description: 'Overview of the field of biotechnology and its applications.', prerequisites: [] },
      { id: 'chem101', code: 'CHEM 1013', name: 'University Chemistry I', credits: 3, type: 'Core', difficulty: 3, status: 'Taken', grade: 'A-', description: 'Fundamental principles of chemistry.', prerequisites: [] },
      { id: 'biot201', code: 'BIOT 2013', name: 'Molecular Cell Biology', credits: 4, type: 'Core', difficulty: 4, status: 'In Progress', grade: 'B+', description: 'In-depth study of the molecular mechanisms of cells.', prerequisites: ['biot101', 'chem101'] },
      { id: 'biot301', code: 'BIOT 3503', name: 'Recombinant DNA Technology', credits: 3, type: 'Core', difficulty: 5, status: 'Remaining', description: 'Techniques for manipulating DNA and creating genetically modified organisms.', prerequisites: ['biot201'] },
      { id: 'biot401', code: 'BIOT 4103', name: 'Bioinformatics', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Computational analysis of biological data.', prerequisites: ['biot301'] },
    ]
  },
  "Chemistry": {
    userPreferences: { gpaGoal: 3.6, maxWeeklyHours: 38, stressTolerance: 4 },
    courses: [
      { id: 'chem101', code: 'CHEM 1013', name: 'University Chemistry I', credits: 3, type: 'Core', difficulty: 3, status: 'Taken', grade: 'A', description: 'Fundamental principles of chemistry.', prerequisites: [] },
      { id: 'ma101', code: 'MATH 2204', name: 'Calculus I', credits: 4, type: 'Core', difficulty: 3, status: 'Taken', grade: 'B', description: 'Differential calculus, limits, and continuity.', prerequisites: [] },
      { id: 'chem102', code: 'CHEM 1023', name: 'University Chemistry II', credits: 3, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'B', description: 'Continuation of Chemistry I.', prerequisites: ['chem101'] },
      { id: 'chem301', code: 'CHEM 3054', name: 'Organic Chemistry I', credits: 4, type: 'Core', difficulty: 5, status: 'Remaining', description: 'The study of carbon-containing compounds.', prerequisites: ['chem102'] },
      { id: 'chem302', code: 'CHEM 3064', name: 'Organic Chemistry II', credits: 4, type: 'Core', difficulty: 5, status: 'Remaining', description: 'Continuation of Organic Chemistry I.', prerequisites: ['chem301'] },
      { id: 'chem401', code: 'CHEM 4203', name: 'Physical Chemistry I', credits: 3, type: 'Core', difficulty: 5, status: 'Remaining', description: 'The study of the physical principles that govern chemical systems.', prerequisites: ['chem102', 'ma101'] },
    ]
  },
  "Communication": {
    userPreferences: { gpaGoal: 3.4, maxWeeklyHours: 25, stressTolerance: 2 },
    courses: [
      { id: 'comm101', code: 'COMM 1003', name: 'Intro to Communication', credits: 3, type: 'Core', difficulty: 1, status: 'Taken', grade: 'A', description: 'An overview of the field of communication studies.', prerequisites: [] },
      { id: 'comm201', code: 'COMM 2323', name: 'Interpersonal Communication', credits: 3, type: 'Core', difficulty: 2, status: 'In Progress', grade: 'A-', description: 'Study of communication in personal relationships.', prerequisites: ['comm101'] },
      { id: 'comm301', code: 'COMM 3363', name: 'Organizational Communication', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Communication within organizations and businesses.', prerequisites: ['comm201'] },
      { id: 'comm401', code: 'COMM 4373', name: 'Communication Theory', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'A survey of major theories in communication.', prerequisites: ['comm301'] },
    ]
  },
  "Engineering Management Systems": {
    userPreferences: { gpaGoal: 3.5, maxWeeklyHours: 35, stressTolerance: 4 },
    courses: [
      { id: 'engr100', code: 'ENGR 1001', name: 'Intro to Engineering', credits: 1, type: 'Core', difficulty: 1, status: 'Taken', grade: 'A', description: 'Introduction to the engineering profession.', prerequisites: [] },
      { id: 'mgmt300', code: 'MGMT 3123', name: 'Principles of Management', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'B+', description: 'Functions of management.', prerequisites: [] },
      { id: 'ems301', code: 'EMS 3013', name: 'Engineering Economy', credits: 3, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'B', description: 'Economic analysis of engineering projects.', prerequisites: ['engr100'] },
      { id: 'ems401', code: 'EMS 4023', name: 'Project Management', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Planning, scheduling, and controlling projects.', prerequisites: ['ems301'] },
      { id: 'ems402', code: 'EMS 4033', name: 'Quality Control', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Statistical methods for quality assurance.', prerequisites: ['ems301'] },
    ]
  },
  "Global Supply Chain Management": {
    userPreferences: { gpaGoal: 3.6, maxWeeklyHours: 30, stressTolerance: 3 },
    courses: [
      { id: 'scm201', code: 'GSCM 2053', name: 'Intro to Supply Chain', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'A', description: 'Overview of supply chain concepts.', prerequisites: [] },
      { id: 'scm301', code: 'GSCM 3013', name: 'Logistics Management', credits: 3, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'B+', description: 'Management of transportation and warehousing.', prerequisites: ['scm201'] },
      { id: 'scm302', code: 'GSCM 3063', name: 'Procurement and Sourcing', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Strategies for purchasing materials and services.', prerequisites: ['scm201'] },
      { id: 'scm401', code: 'GSCM 4053', name: 'Global Supply Chain Strategy', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Managing supply chains on an international scale.', prerequisites: ['scm301', 'scm302'] },
    ]
  },
  "Industrial Engineering": {
    userPreferences: { gpaGoal: 3.7, maxWeeklyHours: 40, stressTolerance: 4 },
    courses: [
      { id: 'engr240', code: 'ENGR 2403', name: 'Statics', credits: 3, type: 'Core', difficulty: 4, status: 'Taken', grade: 'B', description: 'Analysis of forces on bodies in equilibrium.', prerequisites: [] },
      { id: 'ie301', code: 'IE 3113', name: 'Work Design and Measurement', credits: 3, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'B+', description: 'Methods for improving human work systems.', prerequisites: ['engr240'] },
      { id: 'ie302', code: 'IE 3223', name: 'Operations Research I', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Mathematical modeling for decision making.', prerequisites: ['ie301'] },
      { id: 'ie401', code: 'IE 4333', name: 'Production Systems Design', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Design of manufacturing and service systems.', prerequisites: ['ie302'] },
    ]
  },
  "Strategic Communication": {
    userPreferences: { gpaGoal: 3.5, maxWeeklyHours: 28, stressTolerance: 3 },
    courses: [
      { id: 'scom101', code: 'SCOM 1203', name: 'Intro to Strategic Comm', credits: 3, type: 'Core', difficulty: 2, status: 'Taken', grade: 'A', description: 'Overview of PR, advertising, and marketing.', prerequisites: [] },
      { id: 'scom201', code: 'SCOM 2383', name: 'Writing for Strategic Comm', credits: 3, type: 'Core', difficulty: 3, status: 'In Progress', grade: 'A-', description: 'Developing content for various media platforms.', prerequisites: ['scom101'] },
      { id: 'scom301', code: 'SCOM 3333', name: 'Strategic Comm Research', credits: 3, type: 'Core', difficulty: 3, status: 'Remaining', description: 'Audience research and campaign measurement.', prerequisites: ['scom201'] },
      { id: 'scom401', code: 'SCOM 4343', name: 'Strategic Comm Campaigns', credits: 3, type: 'Core', difficulty: 4, status: 'Remaining', description: 'Capstone course to develop a full campaign.', prerequisites: ['scom301'] },
    ]
  }
};