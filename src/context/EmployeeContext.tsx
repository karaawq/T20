import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Employee, CareerPathway, Course, InternalOpportunity, Mentor } from '../types';
import { currentEmployee as defaultEmployee } from '../data/mockData';
import { generateCareerPathways, generateCourseRecommendations, generateInternalOpportunities, generateMentorMatches } from '../utils/recommendationEngine';

interface EmployeeContextType {
  currentEmployee: Employee;
  allEmployees: Employee[];
  careerPathways: CareerPathway[];
  recommendedCourses: Course[];
  internalOpportunities: InternalOpportunity[];
  mentorMatches: Mentor[];
  setCurrentEmployee: (employee: Employee) => void;
  addEmployees: (employees: Employee[]) => void;
  switchEmployee: (employeeId: string) => void;
  refreshRecommendations: () => void;
  clearAllEmployees: () => void;
}

const EmployeeContext = createContext<EmployeeContextType | undefined>(undefined);

export function EmployeeProvider({ children }: { children: ReactNode }) {
  const [allEmployees, setAllEmployees] = useState<Employee[]>([defaultEmployee]);
  const [currentEmployee, setCurrentEmployeeState] = useState<Employee>(defaultEmployee);
  const [careerPathways, setCareerPathways] = useState<CareerPathway[]>([]);
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [internalOpportunities, setInternalOpportunities] = useState<InternalOpportunity[]>([]);
  const [mentorMatches, setMentorMatches] = useState<Mentor[]>([]);

  // Initialize recommendations on mount
  useEffect(() => {
    refreshRecommendations();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const refreshRecommendations = () => {
    // Generate personalized recommendations for current employee
    const pathways = generateCareerPathways(currentEmployee);
    const courses = generateCourseRecommendations(currentEmployee);
    const opportunities = generateInternalOpportunities(currentEmployee);
    const mentors = generateMentorMatches(currentEmployee);

    setCareerPathways(pathways);
    setRecommendedCourses(courses);
    setInternalOpportunities(opportunities);
    setMentorMatches(mentors);
  };

  const setCurrentEmployee = (employee: Employee) => {
    setCurrentEmployeeState(employee);
    
    // Auto-refresh recommendations when employee changes
    setTimeout(() => {
      const pathways = generateCareerPathways(employee);
      const courses = generateCourseRecommendations(employee);
      const opportunities = generateInternalOpportunities(employee);
      const mentors = generateMentorMatches(employee);

      setCareerPathways(pathways);
      setRecommendedCourses(courses);
      setInternalOpportunities(opportunities);
      setMentorMatches(mentors);
    }, 0);
  };

  const addEmployees = (employees: Employee[]) => {
    // Merge new employees with existing ones, avoiding duplicates
    const existingIds = new Set(allEmployees.map(e => e.id));
    const newEmployees = employees.filter(e => !existingIds.has(e.id));
    
    setAllEmployees(prev => [...prev, ...newEmployees]);
    
    // If only one employee was added, switch to them
    if (employees.length === 1) {
      setCurrentEmployee(employees[0]);
    }
  };

  const switchEmployee = (employeeId: string) => {
    const employee = allEmployees.find(e => e.id === employeeId);
    if (employee) {
      setCurrentEmployee(employee);
    }
  };

  const clearAllEmployees = () => {
    setAllEmployees([defaultEmployee]);
    setCurrentEmployee(defaultEmployee);
    setCareerPathways([]);
    setRecommendedCourses([]);
    setInternalOpportunities([]);
    setMentorMatches([]);
  };

  const value: EmployeeContextType = {
    currentEmployee,
    allEmployees,
    careerPathways,
    recommendedCourses,
    internalOpportunities,
    mentorMatches,
    setCurrentEmployee,
    addEmployees,
    switchEmployee,
    refreshRecommendations,
    clearAllEmployees
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployee() {
  const context = useContext(EmployeeContext);
  if (context === undefined) {
    throw new Error('useEmployee must be used within an EmployeeProvider');
  }
  return context;
}
