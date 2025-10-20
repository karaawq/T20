import { Employee, CareerPathway, Course, InternalOpportunity, Mentor, Recognition } from '../types';

// Current logged-in employee
export const currentEmployee: Employee = {
  id: 'emp001',
  name: 'Sarah Chen',
  email: 'sarah.chen@psa.com',
  role: 'Senior Operations Analyst',
  department: 'Port Operations',
  level: 'L4',
  yearsAtPSA: 5,
  skills: [
    { name: 'Data Analysis', category: 'Technical', level: 4, lastAssessed: '2024-09-15' },
    { name: 'Process Optimization', category: 'Operational', level: 4, lastAssessed: '2024-09-15' },
    { name: 'Python', category: 'Technical', level: 3, lastAssessed: '2024-08-20' },
    { name: 'Project Management', category: 'Leadership', level: 3, lastAssessed: '2024-09-15' },
    { name: 'Supply Chain Management', category: 'Domain', level: 4, lastAssessed: '2024-09-15' },
    { name: 'AI/ML Basics', category: 'Technical', level: 2, lastAssessed: '2024-07-10' },
    { name: 'Stakeholder Management', category: 'Leadership', level: 3, lastAssessed: '2024-09-15' },
    { name: 'Digital Transformation', category: 'Strategic', level: 2, lastAssessed: '2024-08-01' },
  ],
  careerHistory: [
    {
      role: 'Senior Operations Analyst',
      department: 'Port Operations',
      startDate: '2023-01-01',
      achievements: [
        'Led automation project reducing processing time by 30%',
        'Mentored 3 junior analysts',
        'Implemented new KPI dashboard'
      ]
    },
    {
      role: 'Operations Analyst',
      department: 'Port Operations',
      startDate: '2020-06-01',
      endDate: '2022-12-31',
      achievements: [
        'Optimized berth allocation process',
        'Received Excellence Award 2021'
      ]
    }
  ],
  trainingHistory: [
    {
      id: 'tr001',
      title: 'Advanced Data Analytics with Python',
      category: 'Technical',
      status: 'completed',
      completedDate: '2024-08-15',
      duration: '40 hours',
      provider: 'Coursera'
    },
    {
      id: 'tr002',
      title: 'Leadership Essentials',
      category: 'Leadership',
      status: 'completed',
      completedDate: '2024-06-30',
      duration: '24 hours',
      provider: 'PSA Academy'
    },
    {
      id: 'tr003',
      title: 'AI for Business Leaders',
      category: 'Strategic',
      status: 'in-progress',
      duration: '30 hours',
      provider: 'LinkedIn Learning'
    },
    {
      id: 'tr004',
      title: 'Change Management Fundamentals',
      category: 'Leadership',
      status: 'recommended',
      duration: '20 hours',
      provider: 'PSA Academy'
    }
  ],
  aspirations: ['Move into management role', 'Lead digital transformation initiatives', 'Develop AI/ML expertise'],
  strengths: ['Analytical thinking', 'Process improvement', 'Team collaboration', 'Data-driven decision making'],
  mentalWellbeingScore: 78,
  engagementScore: 85,
  performanceScore: 92,
  leadershipPotential: 82
};

export const careerPathways: CareerPathway[] = [
  {
    id: 'path001',
    title: 'Operations Manager Track',
    currentRole: 'Senior Operations Analyst',
    targetRole: 'Operations Manager',
    timeline: '12-18 months',
    matchScore: 88,
    requiredSkills: [
      { name: 'Team Leadership', category: 'Leadership', level: 4 },
      { name: 'Budget Management', category: 'Management', level: 3 },
      { name: 'Strategic Planning', category: 'Strategic', level: 4 },
      { name: 'Change Management', category: 'Leadership', level: 3 }
    ],
    skillGaps: [
      { name: 'Budget Management', category: 'Management', level: 3 },
      { name: 'Strategic Planning', category: 'Strategic', level: 4 },
      { name: 'Change Management', category: 'Leadership', level: 3 }
    ],
    recommendedCourses: [],
    internalOpportunities: []
  },
  {
    id: 'path002',
    title: 'Digital Transformation Lead Track',
    currentRole: 'Senior Operations Analyst',
    targetRole: 'Digital Transformation Lead',
    timeline: '18-24 months',
    matchScore: 75,
    requiredSkills: [
      { name: 'AI/ML Expertise', category: 'Technical', level: 4 },
      { name: 'Digital Strategy', category: 'Strategic', level: 4 },
      { name: 'Innovation Management', category: 'Strategic', level: 4 },
      { name: 'Agile Methodologies', category: 'Technical', level: 3 }
    ],
    skillGaps: [
      { name: 'AI/ML Expertise', category: 'Technical', level: 4 },
      { name: 'Digital Strategy', category: 'Strategic', level: 4 },
      { name: 'Innovation Management', category: 'Strategic', level: 4 },
      { name: 'Agile Methodologies', category: 'Technical', level: 3 }
    ],
    recommendedCourses: [],
    internalOpportunities: []
  },
  {
    id: 'path003',
    title: 'Senior Data Analyst Track',
    currentRole: 'Senior Operations Analyst',
    targetRole: 'Senior Data Analyst',
    timeline: '6-12 months',
    matchScore: 92,
    requiredSkills: [
      { name: 'Advanced Analytics', category: 'Technical', level: 5 },
      { name: 'Machine Learning', category: 'Technical', level: 4 },
      { name: 'SQL & Databases', category: 'Technical', level: 4 },
      { name: 'Data Visualization', category: 'Technical', level: 4 }
    ],
    skillGaps: [
      { name: 'Machine Learning', category: 'Technical', level: 4 },
      { name: 'SQL & Databases', category: 'Technical', level: 4 }
    ],
    recommendedCourses: [],
    internalOpportunities: []
  }
];

export const recommendedCourses: Course[] = [
  {
    id: 'course001',
    title: 'Strategic Leadership Program',
    description: 'Comprehensive program covering strategic thinking, team leadership, and organizational change management.',
    duration: '8 weeks',
    category: 'Leadership',
    level: 'Advanced',
    provider: 'PSA Academy',
    format: 'hybrid',
    relevanceScore: 95
  },
  {
    id: 'course002',
    title: 'Applied Machine Learning',
    description: 'Hands-on course covering ML algorithms, model deployment, and real-world applications in operations.',
    duration: '12 weeks',
    category: 'Technical',
    level: 'Intermediate',
    provider: 'Coursera',
    format: 'online',
    relevanceScore: 88
  },
  {
    id: 'course003',
    title: 'Change Management Certification',
    description: 'Industry-recognized certification in leading organizational change and transformation initiatives.',
    duration: '6 weeks',
    category: 'Leadership',
    level: 'Intermediate',
    provider: 'PSA Academy',
    format: 'in-person',
    relevanceScore: 90
  },
  {
    id: 'course004',
    title: 'Digital Transformation Strategy',
    description: 'Learn to design and execute digital transformation initiatives in complex organizations.',
    duration: '10 weeks',
    category: 'Strategic',
    level: 'Advanced',
    provider: 'LinkedIn Learning',
    format: 'online',
    relevanceScore: 85
  },
  {
    id: 'course005',
    title: 'Financial Management for Non-Finance Managers',
    description: 'Essential financial concepts, budgeting, and cost management for operational leaders.',
    duration: '4 weeks',
    category: 'Management',
    level: 'Intermediate',
    provider: 'PSA Academy',
    format: 'hybrid',
    relevanceScore: 82
  },
  {
    id: 'course006',
    title: 'Agile Project Management',
    description: 'Master agile methodologies and scrum framework for managing digital projects.',
    duration: '5 weeks',
    category: 'Technical',
    level: 'Intermediate',
    provider: 'Udemy',
    format: 'online',
    relevanceScore: 78
  }
];

export const internalOpportunities: InternalOpportunity[] = [
  {
    id: 'opp001',
    role: 'Operations Manager',
    department: 'Container Terminal Operations',
    location: 'Singapore',
    type: 'permanent',
    matchScore: 88,
    postedDate: '2024-10-10',
    description: 'Lead a team of 15 operations analysts in optimizing container terminal efficiency and implementing automation solutions.'
  },
  {
    id: 'opp002',
    role: 'Digital Innovation Project Lead',
    department: 'Digital Transformation',
    location: 'Singapore',
    type: 'project',
    matchScore: 75,
    postedDate: '2024-10-12',
    description: '12-month project to lead AI-powered predictive maintenance initiative across port facilities.'
  },
  {
    id: 'opp003',
    role: 'Senior Business Analyst',
    department: 'Strategy & Planning',
    location: 'Singapore',
    type: 'permanent',
    matchScore: 82,
    postedDate: '2024-10-05',
    description: 'Drive strategic initiatives and business analytics to support port expansion and optimization programs.'
  },
  {
    id: 'opp004',
    role: 'Operations Excellence Consultant',
    department: 'Regional Operations',
    location: 'Various (Rotation)',
    type: 'rotation',
    matchScore: 79,
    postedDate: '2024-10-08',
    description: '18-month rotation program working across PSA international terminals to implement best practices.'
  }
];

export const mentors: Mentor[] = [
  {
    id: 'men001',
    name: 'Dr. Michael Tan',
    role: 'Director of Operations',
    department: 'Port Operations',
    expertise: ['Strategic Leadership', 'Operations Management', 'Change Management'],
    yearsAtPSA: 15,
    availability: 'available',
    matchScore: 92
  },
  {
    id: 'men002',
    name: 'Lisa Wang',
    role: 'Head of Digital Transformation',
    department: 'Digital & Technology',
    expertise: ['Digital Strategy', 'AI/ML', 'Innovation'],
    yearsAtPSA: 8,
    availability: 'limited',
    matchScore: 88
  },
  {
    id: 'men003',
    name: 'Raj Kumar',
    role: 'Senior Manager',
    department: 'Data Analytics',
    expertise: ['Data Science', 'Predictive Analytics', 'Team Leadership'],
    yearsAtPSA: 12,
    availability: 'available',
    matchScore: 85
  },
  {
    id: 'men004',
    name: 'Emily Ng',
    role: 'Regional Operations Manager',
    department: 'Regional Operations',
    expertise: ['International Operations', 'Stakeholder Management', 'Process Excellence'],
    yearsAtPSA: 10,
    availability: 'available',
    matchScore: 80
  }
];

export const recognitions: Recognition[] = [
  {
    id: 'rec001',
    fromEmployee: 'John Lim',
    toEmployee: 'Sarah Chen',
    value: 'Excellence',
    message: 'Outstanding work on the automation project! Your analytical insights saved us weeks of implementation time.',
    date: '2024-10-15',
    isPublic: true
  },
  {
    id: 'rec002',
    fromEmployee: 'Maria Garcia',
    toEmployee: 'Sarah Chen',
    value: 'Collaboration',
    message: 'Thank you for mentoring our new team members. Your patience and guidance made a huge difference.',
    date: '2024-10-10',
    isPublic: true
  },
  {
    id: 'rec003',
    fromEmployee: 'David Lee',
    toEmployee: 'Sarah Chen',
    value: 'Innovation',
    message: 'Your creative approach to the KPI dashboard transformed how we track performance. Game changer!',
    date: '2024-10-05',
    isPublic: true
  }
];

export const skillCategories = [
  'Technical',
  'Leadership',
  'Strategic',
  'Operational',
  'Domain',
  'Management'
];

export const psaValues = [
  'Excellence',
  'Collaboration',
  'Innovation',
  'Integrity',
  'Safety'
];
