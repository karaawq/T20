import { Employee, CareerPathway, Course, InternalOpportunity, Mentor } from '../types';

/**
 * Generate personalized career pathways based on employee profile
 */
export function generateCareerPathways(employee: Employee): CareerPathway[] {
  const pathways: CareerPathway[] = [];
  
  // Analyze employee's current state
  const hasLeadershipSkills = employee.skills.some(s => s.category === 'Leadership' && s.level >= 3);
  const hasTechnicalSkills = employee.skills.some(s => s.category === 'Technical' && s.level >= 3);
  const hasStrategicSkills = employee.skills.some(s => s.category === 'Strategic' && s.level >= 3);
  const currentLevel = parseInt(employee.level.replace('L', '')) || 1;
  
  // Management track - for those with leadership aspirations
  if (employee.aspirations.some(a => a.toLowerCase().includes('manage') || a.toLowerCase().includes('lead'))) {
    const managementPath: CareerPathway = {
      id: `path_mgmt_${employee.id}`,
      title: 'Management Track',
      currentRole: employee.role,
      targetRole: getManagementRole(employee.role, currentLevel),
      timeline: hasLeadershipSkills ? '12-18 months' : '18-24 months',
      matchScore: calculateManagementMatchScore(employee),
      requiredSkills: [
        { name: 'Team Leadership', category: 'Leadership', level: 4 },
        { name: 'Budget Management', category: 'Management', level: 3 },
        { name: 'Strategic Planning', category: 'Strategic', level: 4 },
        { name: 'Change Management', category: 'Leadership', level: 3 }
      ],
      skillGaps: identifySkillGaps(employee, ['Team Leadership', 'Budget Management', 'Strategic Planning', 'Change Management']),
      recommendedCourses: [],
      internalOpportunities: []
    };
    pathways.push(managementPath);
  }

  // Technical specialist track - for those with strong technical skills
  if (hasTechnicalSkills) {
    const technicalPath: CareerPathway = {
      id: `path_tech_${employee.id}`,
      title: 'Technical Specialist Track',
      currentRole: employee.role,
      targetRole: getTechnicalRole(employee.role, currentLevel),
      timeline: '6-12 months',
      matchScore: calculateTechnicalMatchScore(employee),
      requiredSkills: [
        { name: 'Advanced Technical Skills', category: 'Technical', level: 5 },
        { name: 'Innovation', category: 'Strategic', level: 4 },
        { name: 'Mentorship', category: 'Leadership', level: 3 }
      ],
      skillGaps: identifySkillGaps(employee, ['Advanced Technical Skills', 'Innovation', 'Mentorship']),
      recommendedCourses: [],
      internalOpportunities: []
    };
    pathways.push(technicalPath);
  }

  // Digital transformation track - for those interested in digital/AI
  if (employee.aspirations.some(a => 
    a.toLowerCase().includes('digital') || 
    a.toLowerCase().includes('ai') || 
    a.toLowerCase().includes('transform')
  )) {
    const digitalPath: CareerPathway = {
      id: `path_digital_${employee.id}`,
      title: 'Digital Transformation Track',
      currentRole: employee.role,
      targetRole: 'Digital Transformation Lead',
      timeline: '18-24 months',
      matchScore: calculateDigitalMatchScore(employee),
      requiredSkills: [
        { name: 'AI/ML', category: 'Technical', level: 4 },
        { name: 'Digital Strategy', category: 'Strategic', level: 4 },
        { name: 'Innovation Management', category: 'Strategic', level: 4 },
        { name: 'Agile Methodologies', category: 'Technical', level: 3 }
      ],
      skillGaps: identifySkillGaps(employee, ['AI/ML', 'Digital Strategy', 'Innovation Management', 'Agile Methodologies']),
      recommendedCourses: [],
      internalOpportunities: []
    };
    pathways.push(digitalPath);
  }

  // Always include a progression in current role
  if (currentLevel < 5) {
    const progressionPath: CareerPathway = {
      id: `path_prog_${employee.id}`,
      title: 'Current Role Advancement',
      currentRole: employee.role,
      targetRole: `Senior ${employee.role}`,
      timeline: '6-12 months',
      matchScore: 90,
      requiredSkills: employee.skills.map(s => ({ ...s, level: Math.min(5, s.level + 1) })).slice(0, 4),
      skillGaps: employee.skills.filter(s => s.level < 4).slice(0, 2),
      recommendedCourses: [],
      internalOpportunities: []
    };
    pathways.push(progressionPath);
  }

  return pathways.sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * Generate personalized course recommendations
 */
export function generateCourseRecommendations(employee: Employee): Course[] {
  const recommendations: Course[] = [];
  
  // Based on skill gaps
  const weakSkills = employee.skills.filter(s => s.level < 3);
  const skillCategories = new Set(weakSkills.map(s => s.category));
  
  // Leadership courses for those aspiring to management
  if (employee.aspirations.some(a => a.toLowerCase().includes('manage') || a.toLowerCase().includes('lead'))) {
    recommendations.push({
      id: `course_lead_${employee.id}`,
      title: 'Strategic Leadership Program',
      description: 'Comprehensive program covering strategic thinking, team leadership, and organizational change management.',
      duration: '8 weeks',
      category: 'Leadership',
      level: 'Advanced',
      provider: 'PSA Academy',
      format: 'hybrid',
      relevanceScore: 95
    });
  }

  // Technical courses based on skill gaps
  if (skillCategories.has('Technical')) {
    recommendations.push({
      id: `course_tech_${employee.id}`,
      title: 'Advanced Technical Skills Development',
      description: 'Hands-on training in cutting-edge technical tools and methodologies relevant to your role.',
      duration: '12 weeks',
      category: 'Technical',
      level: 'Intermediate',
      provider: 'Coursera',
      format: 'online',
      relevanceScore: 88
    });
  }

  // AI/ML courses for digital transformation aspirations
  if (employee.aspirations.some(a => a.toLowerCase().includes('ai') || a.toLowerCase().includes('digital'))) {
    recommendations.push({
      id: `course_ai_${employee.id}`,
      title: 'Applied AI and Machine Learning',
      description: 'Practical AI/ML applications for business and operations optimization.',
      duration: '10 weeks',
      category: 'Technical',
      level: 'Intermediate',
      provider: 'LinkedIn Learning',
      format: 'online',
      relevanceScore: 85
    });
  }

  // Change management for transformation roles
  if (employee.role.toLowerCase().includes('senior') || employee.yearsAtPSA >= 3) {
    recommendations.push({
      id: `course_change_${employee.id}`,
      title: 'Change Management Certification',
      description: 'Industry-recognized certification in leading organizational change and transformation initiatives.',
      duration: '6 weeks',
      category: 'Leadership',
      level: 'Intermediate',
      provider: 'PSA Academy',
      format: 'in-person',
      relevanceScore: 82
    });
  }

  // Data analytics for analytical roles
  if (employee.role.toLowerCase().includes('analyst') || employee.skills.some(s => s.name.toLowerCase().includes('data'))) {
    recommendations.push({
      id: `course_data_${employee.id}`,
      title: 'Advanced Data Analytics',
      description: 'Master data visualization, statistical analysis, and predictive modeling techniques.',
      duration: '8 weeks',
      category: 'Technical',
      level: 'Advanced',
      provider: 'Coursera',
      format: 'online',
      relevanceScore: 87
    });
  }

  return recommendations.sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));
}

/**
 * Generate internal opportunity matches
 */
export function generateInternalOpportunities(employee: Employee): InternalOpportunity[] {
  const opportunities: InternalOpportunity[] = [];
  const currentLevel = parseInt(employee.level.replace('L', '')) || 1;
  
  // Management opportunity
  if (employee.aspirations.some(a => a.toLowerCase().includes('manage'))) {
    opportunities.push({
      id: `opp_mgmt_${employee.id}`,
      role: `${employee.department} Manager`,
      department: employee.department,
      location: 'Singapore',
      type: 'permanent',
      matchScore: calculateManagementMatchScore(employee),
      postedDate: new Date().toISOString().split('T')[0],
      description: `Lead a team in ${employee.department}, driving operational excellence and team development.`
    });
  }

  // Project opportunity for those with 3+ years experience
  if (employee.yearsAtPSA >= 3) {
    opportunities.push({
      id: `opp_proj_${employee.id}`,
      role: 'Digital Innovation Project Lead',
      department: 'Digital Transformation',
      location: 'Singapore',
      type: 'project',
      matchScore: calculateDigitalMatchScore(employee),
      postedDate: new Date().toISOString().split('T')[0],
      description: '12-month project to lead innovation initiatives leveraging your expertise.'
    });
  }

  // Senior role progression
  if (currentLevel >= 3 && !employee.role.toLowerCase().includes('senior')) {
    opportunities.push({
      id: `opp_senior_${employee.id}`,
      role: `Senior ${employee.role}`,
      department: employee.department,
      location: 'Singapore',
      type: 'permanent',
      matchScore: 85,
      postedDate: new Date().toISOString().split('T')[0],
      description: `Advanced ${employee.role} position with increased responsibility and leadership opportunities.`
    });
  }

  // Cross-functional rotation
  if (employee.yearsAtPSA >= 2) {
    opportunities.push({
      id: `opp_rotation_${employee.id}`,
      role: 'Cross-Functional Rotation Program',
      department: 'Regional Operations',
      location: 'Various',
      type: 'rotation',
      matchScore: 75,
      postedDate: new Date().toISOString().split('T')[0],
      description: '18-month rotation program across different PSA functions and locations.'
    });
  }

  return opportunities.sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * Generate mentor matches
 */
export function generateMentorMatches(employee: Employee): Mentor[] {
  const mentors: Mentor[] = [];
  
  // Leadership mentor
  if (employee.aspirations.some(a => a.toLowerCase().includes('lead') || a.toLowerCase().includes('manage'))) {
    mentors.push({
      id: `mentor_lead_${employee.id}`,
      name: 'Senior Leadership Mentor',
      role: 'Director of Operations',
      department: employee.department,
      expertise: ['Strategic Leadership', 'Operations Management', 'Change Management'],
      yearsAtPSA: 15,
      availability: 'available',
      matchScore: 92
    });
  }

  // Technical mentor
  if (employee.skills.some(s => s.category === 'Technical')) {
    mentors.push({
      id: `mentor_tech_${employee.id}`,
      name: 'Technical Expert Mentor',
      role: 'Senior Technical Specialist',
      department: 'Technology & Innovation',
      expertise: ['Technical Excellence', 'Innovation', 'Best Practices'],
      yearsAtPSA: 10,
      availability: 'available',
      matchScore: 85
    });
  }

  // Career development mentor
  mentors.push({
    id: `mentor_career_${employee.id}`,
    name: 'Career Development Mentor',
    role: 'Senior Manager',
    department: 'Human Resources',
    expertise: ['Career Planning', 'Professional Development', 'Skill Development'],
    yearsAtPSA: 8,
    availability: 'available',
    matchScore: 80
  });

  return mentors.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
}

// Helper functions
function getManagementRole(currentRole: string, level: number): string {
  if (currentRole.toLowerCase().includes('analyst')) return 'Operations Manager';
  if (currentRole.toLowerCase().includes('engineer')) return 'Engineering Manager';
  if (currentRole.toLowerCase().includes('specialist')) return 'Team Lead';
  return 'Manager';
}

function getTechnicalRole(currentRole: string, level: number): string {
  if (currentRole.toLowerCase().includes('senior')) return 'Principal ' + currentRole.replace('Senior ', '');
  return 'Senior Technical Specialist';
}

function identifySkillGaps(employee: Employee, requiredSkillNames: string[]): any[] {
  const employeeSkillNames = employee.skills.map(s => s.name.toLowerCase());
  return requiredSkillNames
    .filter(name => !employeeSkillNames.includes(name.toLowerCase()))
    .map(name => ({
      name,
      category: getSkillCategory(name),
      level: 3
    }));
}

function getSkillCategory(skillName: string): string {
  const name = skillName.toLowerCase();
  if (name.includes('leadership') || name.includes('management') || name.includes('team')) return 'Leadership';
  if (name.includes('technical') || name.includes('ai') || name.includes('data')) return 'Technical';
  if (name.includes('strategic') || name.includes('planning') || name.includes('innovation')) return 'Strategic';
  return 'General';
}

function calculateManagementMatchScore(employee: Employee): number {
  let score = 60; // Base score
  
  // Experience bonus
  score += Math.min(employee.yearsAtPSA * 3, 15);
  
  // Leadership skills bonus
  const leadershipSkills = employee.skills.filter(s => s.category === 'Leadership');
  score += leadershipSkills.length * 5;
  score += leadershipSkills.reduce((sum, s) => sum + s.level, 0);
  
  // Performance bonus
  if (employee.performanceScore) score += (employee.performanceScore - 70) / 3;
  if (employee.leadershipPotential) score += (employee.leadershipPotential - 70) / 3;
  
  return Math.min(Math.round(score), 95);
}

function calculateTechnicalMatchScore(employee: Employee): number {
  let score = 70; // Base score
  
  // Technical skills bonus
  const technicalSkills = employee.skills.filter(s => s.category === 'Technical');
  score += technicalSkills.reduce((sum, s) => sum + s.level * 2, 0);
  
  // Performance bonus
  if (employee.performanceScore) score += (employee.performanceScore - 70) / 4;
  
  return Math.min(Math.round(score), 95);
}

function calculateDigitalMatchScore(employee: Employee): number {
  let score = 50; // Base score
  
  // Digital/AI skills bonus
  const digitalSkills = employee.skills.filter(s => 
    s.name.toLowerCase().includes('ai') || 
    s.name.toLowerCase().includes('digital') ||
    s.name.toLowerCase().includes('data')
  );
  score += digitalSkills.reduce((sum, s) => sum + s.level * 3, 0);
  
  // Innovation potential
  if (employee.strengths.some(s => s.toLowerCase().includes('innovation'))) score += 10;
  
  // Strategic thinking
  const strategicSkills = employee.skills.filter(s => s.category === 'Strategic');
  score += strategicSkills.length * 5;
  
  return Math.min(Math.round(score), 95);
}
