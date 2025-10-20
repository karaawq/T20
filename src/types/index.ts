// Core data types for PSA Career Development Platform

// New comprehensive format support
export interface Language {
  language: string;
  proficiency: string;
}

export interface PersonalInfo {
  name: string;
  email: string;
  office_location?: string;
  languages?: Language[];
}

export interface EmploymentInfo {
  job_title: string;
  department: string;
  unit?: string;
  line_manager?: string;
  in_role_since?: string;
  hire_date?: string;
  last_updated?: string;
}

export interface EmployeeSkill {
  function_area?: string;
  specialization?: string;
  skill_name: string;
}

export interface Competency {
  name: string;
  level: string;
}

export interface Period {
  start: string;
  end: string | null;
}

export interface Experience {
  type: string;
  organization: string;
  program: string;
  period: Period;
  focus: string;
}

export interface PositionHistory {
  role_title: string;
  organization: string;
  period: Period;
  focus_areas?: string[];
  key_skills_used?: string[];
}

export interface Project {
  project_name: string;
  role: string;
  period: Period;
  description: string;
  outcomes?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: Period;
}

export interface Employee {
  // Core fields (backward compatible)
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  level: string;
  yearsAtPSA: number;
  avatar?: string;
  skills: Skill[];
  careerHistory: CareerHistoryItem[];
  trainingHistory: TrainingItem[];
  aspirations: string[];
  strengths: string[];
  mentalWellbeingScore?: number;
  engagementScore?: number;
  performanceScore?: number;
  leadershipPotential?: number;

  // New comprehensive format (optional)
  employee_id?: string;
  personal_info?: PersonalInfo;
  employment_info?: EmploymentInfo;
  employee_skills?: EmployeeSkill[];
  competencies?: Competency[];
  experiences?: Experience[];
  positions_history?: PositionHistory[];
  projects?: Project[];
  education?: Education[];
}

export interface Skill {
  name: string;
  category: string;
  level: number; // 1-5
  lastAssessed?: string;
}

export interface CareerHistoryItem {
  role: string;
  department: string;
  startDate: string;
  endDate?: string;
  achievements: string[];
}

export interface TrainingItem {
  id: string;
  title: string;
  category: string;
  status: 'completed' | 'in-progress' | 'recommended';
  completedDate?: string;
  duration: string;
  provider?: string;
}

export interface CareerPathway {
  id: string;
  title: string;
  currentRole: string;
  targetRole: string;
  timeline: string;
  matchScore: number;
  requiredSkills: Skill[];
  skillGaps: Skill[];
  recommendedCourses: Course[];
  internalOpportunities: InternalOpportunity[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: string;
  level: string;
  provider: string;
  format: 'online' | 'in-person' | 'hybrid';
  relevanceScore?: number;
}

export interface InternalOpportunity {
  id: string;
  role: string;
  department: string;
  location: string;
  type: 'permanent' | 'project' | 'rotation';
  matchScore: number;
  postedDate: string;
  description: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  department: string;
  expertise: string[];
  yearsAtPSA: number;
  availability: 'available' | 'limited' | 'unavailable';
  matchScore?: number;
  avatar?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type?: 'career' | 'wellbeing' | 'learning' | 'general';
}

export interface Recognition {
  id: string;
  fromEmployee: string;
  toEmployee: string;
  value: string;
  message: string;
  date: string;
  isPublic: boolean;
}
