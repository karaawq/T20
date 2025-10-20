import { Employee } from '../types';
import * as XLSX from 'xlsx';

export interface ParsedEmployeeData {
  employees: Employee[];
  errors: string[];
}

/**
 * Parses CSV data into Employee objects
 */
export function parseCSV(csvText: string): ParsedEmployeeData {
  const errors: string[] = [];
  const employees: Employee[] = [];
  
  try {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) {
      errors.push('CSV file must have at least a header row and one data row');
      return { employees, errors };
    }

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    // Validate required headers
    const requiredHeaders = ['id', 'name', 'email', 'role', 'department', 'level'];
    const missingHeaders = requiredHeaders.filter(h => !headers.includes(h));
    if (missingHeaders.length > 0) {
      errors.push(`Missing required columns: ${missingHeaders.join(', ')}`);
      return { employees, errors };
    }

    // Parse each employee row
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      try {
        const values = parseCSVLine(line);
        const employee = parseEmployeeFromRow(headers, values);
        employees.push(employee);
      } catch (error) {
        errors.push(`Error parsing line ${i + 1}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  } catch (error) {
    errors.push(`CSV parsing error: ${error instanceof Error ? error.message : String(error)}`);
  }

  return { employees, errors };
}

/**
 * Parses JSON data into Employee objects
 */
export function parseJSON(jsonText: string): ParsedEmployeeData {
  const errors: string[] = [];
  const employees: Employee[] = [];

  try {
    const data = JSON.parse(jsonText);
    
    // Handle both array of employees and single employee
    const employeeArray = Array.isArray(data) ? data : [data];

    for (let i = 0; i < employeeArray.length; i++) {
      try {
        const employee = parseEmployeeFromJSON(employeeArray[i]);
        employees.push(employee);
      } catch (error) {
        errors.push(`Error parsing employee ${i + 1}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  } catch (error) {
    errors.push(`JSON parsing error: ${error instanceof Error ? error.message : String(error)}`);
  }

  return { employees, errors };
}

/**
 * Parses Excel data into Employee objects
 */
export function parseExcel(file: File): Promise<ParsedEmployeeData> {
  return new Promise((resolve) => {
    const errors: string[] = [];
    const employees: Employee[] = [];

    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Get the first sheet
        const firstSheetName = workbook.SheetNames[0];
        if (!firstSheetName) {
          errors.push('Excel file is empty');
          resolve({ employees, errors });
          return;
        }

        const worksheet = workbook.Sheets[firstSheetName];
        
        // Convert to JSON with header row
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
          raw: false,
          defval: ''
        });

        if (jsonData.length === 0) {
          errors.push('No data found in Excel file');
          resolve({ employees, errors });
          return;
        }

        // Parse each row
        for (let i = 0; i < jsonData.length; i++) {
          try {
            const employee = parseEmployeeFromJSON(jsonData[i]);
            employees.push(employee);
          } catch (error) {
            errors.push(`Error parsing row ${i + 2}: ${error instanceof Error ? error.message : String(error)}`);
          }
        }
      } catch (error) {
        errors.push(`Excel parsing error: ${error instanceof Error ? error.message : String(error)}`);
      }

      resolve({ employees, errors });
    };

    reader.onerror = () => {
      errors.push('Error reading Excel file');
      resolve({ employees, errors });
    };

    reader.readAsArrayBuffer(file);
  });
}

/**
 * Parses PDF data into Employee objects
 * Note: PDF parsing is limited in browser environments. For best results,
 * convert PDFs to CSV, JSON, or Excel format before uploading.
 */
export async function parsePDF(file: File): Promise<ParsedEmployeeData> {
  const errors: string[] = [];
  const employees: Employee[] = [];

  try {
    // Try to read as text (works for text-based PDFs)
    const text = await file.text();
    
    if (!text.trim()) {
      errors.push('No text content found in PDF. Please ensure the PDF contains readable text data.');
      return { employees, errors };
    }

    // Try to parse as JSON if it looks like JSON
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      try {
        const result = parseJSON(jsonMatch[0]);
        if (result.employees.length > 0) {
          return result;
        }
      } catch {
        // Continue to other parsing methods
      }
    }

    // Try to parse as CSV-like data
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);
    
    // Look for CSV-like structure (contains commas and has multiple lines)
    if (lines.length > 1) {
      const firstLine = lines[0];
      const commaCount = (firstLine.match(/,/g) || []).length;
      
      if (commaCount >= 5) { // Likely CSV with multiple columns
        const csvText = lines.join('\n');
        const result = parseCSV(csvText);
        if (result.employees.length > 0) {
          return result;
        }
      }
    }

    // Try to parse as structured text with key-value pairs
    const employeeBlocks = extractEmployeeBlocksFromText(text);
    if (employeeBlocks.length > 0) {
      for (const block of employeeBlocks) {
        try {
          const employee = parseEmployeeFromTextBlock(block);
          employees.push(employee);
        } catch (error) {
          errors.push(`Error parsing employee block: ${error instanceof Error ? error.message : String(error)}`);
        }
      }
    }

    if (employees.length === 0) {
      errors.push('Could not extract structured employee data from PDF. For best results, please convert the PDF to CSV, JSON, or Excel format, or ensure the PDF contains data in one of these structured formats.');
    }
  } catch (error) {
    errors.push(`PDF parsing error: ${error instanceof Error ? error.message : String(error)}`);
    errors.push('For best results with PDF files, please convert them to CSV, JSON, or Excel format before uploading.');
  }

  return { employees, errors };
}

/**
 * Extract employee data blocks from unstructured text
 */
function extractEmployeeBlocksFromText(text: string): string[] {
  const blocks: string[] = [];
  
  // Split by common delimiters that might separate employee records
  const patterns = [
    /Employee\s+ID:/gi,
    /ID:/gi,
    /Name:/gi,
  ];

  for (const pattern of patterns) {
    const matches = text.split(pattern);
    if (matches.length > 2) {
      // This pattern seems to work
      for (let i = 1; i < matches.length; i++) {
        blocks.push(matches[i]);
      }
      break;
    }
  }

  return blocks;
}

/**
 * Parse employee from text block with key-value pairs
 */
function parseEmployeeFromTextBlock(block: string): Employee {
  const data: any = {};
  
  // Common field patterns
  const patterns = {
    id: /(?:ID|Employee\s+ID|Emp\s+ID)[\s:]+([^\n,]+)/i,
    name: /(?:Name|Employee\s+Name)[\s:]+([^\n,]+)/i,
    email: /(?:Email|E-mail)[\s:]+([^\n,]+)/i,
    role: /(?:Role|Position|Job\s+Title)[\s:]+([^\n,]+)/i,
    department: /(?:Department|Dept)[\s:]+([^\n,]+)/i,
    level: /(?:Level|Grade)[\s:]+([^\n,]+)/i,
    yearsAtPSA: /(?:Years|Years\s+at\s+PSA|Experience)[\s:]+([0-9]+)/i,
    skills: /(?:Skills)[\s:]+([^\n]+)/i,
    aspirations: /(?:Aspirations|Goals|Career\s+Goals)[\s:]+([^\n]+)/i,
    strengths: /(?:Strengths)[\s:]+([^\n]+)/i,
  };

  for (const [key, pattern] of Object.entries(patterns)) {
    const match = block.match(pattern);
    if (match) {
      data[key] = match[1].trim();
    }
  }

  return parseEmployeeFromJSON(data);
}

/**
 * Parse a CSV line handling quoted values
 */
function parseCSVLine(line: string): string[] {
  const values: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      values.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  values.push(current.trim());

  return values;
}

/**
 * Convert CSV row to Employee object
 */
function parseEmployeeFromRow(headers: string[], values: string[]): Employee {
  const getVal = (key: string) => {
    const index = headers.indexOf(key);
    return index >= 0 ? values[index] : '';
  };

  const employee: Employee = {
    id: getVal('id') || `emp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: getVal('name') || 'Unknown',
    email: getVal('email') || '',
    role: getVal('role') || 'Not specified',
    department: getVal('department') || 'Not specified',
    level: getVal('level') || 'L1',
    yearsAtPSA: parseInt(getVal('yearsatpsa') || getVal('years') || '0') || 0,
    skills: parseSkillsString(getVal('skills')),
    careerHistory: parseCareerHistoryString(getVal('careerhistory') || getVal('history')),
    trainingHistory: [],
    aspirations: parseArrayString(getVal('aspirations') || getVal('goals')),
    strengths: parseArrayString(getVal('strengths')),
    mentalWellbeingScore: parseFloat(getVal('mentalwellbeingscore') || getVal('wellbeing')) || undefined,
    engagementScore: parseFloat(getVal('engagementscore') || getVal('engagement')) || undefined,
    performanceScore: parseFloat(getVal('performancescore') || getVal('performance')) || undefined,
    leadershipPotential: parseFloat(getVal('leadershippotential') || getVal('leadership')) || undefined,
  };

  return employee;
}

/**
 * Convert JSON object to Employee
 * Supports both old format and new comprehensive format
 */
function parseEmployeeFromJSON(data: any): Employee {
  // Check if it's the new comprehensive format
  const isNewFormat = data.employee_id && data.personal_info && data.employment_info;

  if (isNewFormat) {
    // Parse new comprehensive format
    const personalInfo = data.personal_info || {};
    const employmentInfo = data.employment_info || {};
    
    // Calculate years at PSA from hire_date if available
    let yearsAtPSA = 0;
    if (employmentInfo.hire_date) {
      const hireDate = new Date(employmentInfo.hire_date);
      const today = new Date();
      yearsAtPSA = Math.max(0, today.getFullYear() - hireDate.getFullYear());
    }

    // Determine level based on role title (simple heuristic)
    let level = 'L3'; // Default
    const jobTitle = employmentInfo.job_title?.toLowerCase() || '';
    if (jobTitle.includes('senior') || jobTitle.includes('manager')) {
      level = 'L4';
    } else if (jobTitle.includes('lead') || jobTitle.includes('principal')) {
      level = 'L5';
    } else if (jobTitle.includes('analyst') || jobTitle.includes('associate') || jobTitle.includes('trainee')) {
      level = 'L2';
    }

    // Convert new format skills to old format
    const skills = Array.isArray(data.skills) ? data.skills.map((skill: any) => ({
      name: skill.skill_name || 'Unknown Skill',
      category: skill.function_area || skill.specialization || 'General',
      level: 4, // Default proficiency level
      lastAssessed: new Date().toISOString().split('T')[0]
    })) : [];

    // Add competencies as skills
    if (Array.isArray(data.competencies)) {
      data.competencies.forEach((comp: any) => {
        const levelMap: { [key: string]: number } = {
          'Beginner': 2,
          'Intermediate': 3,
          'Advanced': 4,
          'Expert': 5
        };
        skills.push({
          name: comp.name,
          category: 'Competency',
          level: levelMap[comp.level] || 3,
          lastAssessed: new Date().toISOString().split('T')[0]
        });
      });
    }

    // Convert positions_history to careerHistory
    const careerHistory = Array.isArray(data.positions_history) ? data.positions_history.map((pos: any) => ({
      role: pos.role_title || 'Previous Role',
      department: employmentInfo.department || 'Unknown',
      startDate: pos.period?.start || '',
      endDate: pos.period?.end || undefined,
      achievements: pos.focus_areas || []
    })) : [];

    // Extract aspirations from experiences or use default
    const aspirations: string[] = [];
    if (Array.isArray(data.experiences)) {
      data.experiences.forEach((exp: any) => {
        if (exp.focus) {
          aspirations.push(exp.focus);
        }
      });
    }

    // Extract strengths from competencies
    const strengths = Array.isArray(data.competencies) 
      ? data.competencies.filter((c: any) => c.level === 'Advanced' || c.level === 'Expert').map((c: any) => c.name)
      : [];

    const employee: Employee = {
      id: data.employee_id,
      name: personalInfo.name || 'Unknown',
      email: personalInfo.email || '',
      role: employmentInfo.job_title || 'Not specified',
      department: employmentInfo.department || 'Not specified',
      level: level,
      yearsAtPSA: yearsAtPSA,
      skills: skills,
      careerHistory: careerHistory,
      trainingHistory: [],
      aspirations: aspirations.length > 0 ? aspirations.slice(0, 3) : ['Career advancement', 'Skill development'],
      strengths: strengths.length > 0 ? strengths : ['Professional expertise'],
      mentalWellbeingScore: 75,
      engagementScore: 80,
      performanceScore: 85,
      leadershipPotential: 78,
      // Store original comprehensive data
      employee_id: data.employee_id,
      personal_info: data.personal_info,
      employment_info: data.employment_info,
      employee_skills: data.skills,
      competencies: data.competencies,
      experiences: data.experiences,
      positions_history: data.positions_history,
      projects: data.projects,
      education: data.education,
    };

    return employee;
  }

  // Old format parsing
  if (!data.id && !data.name) {
    throw new Error('Employee must have at least id or name field');
  }

  const employee: Employee = {
    id: data.id || `emp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: data.name,
    email: data.email || '',
    role: data.role || 'Not specified',
    department: data.department || 'Not specified',
    level: data.level || 'L1',
    yearsAtPSA: data.yearsAtPSA || data.years || 0,
    skills: Array.isArray(data.skills) ? data.skills : parseSkillsString(data.skills || ''),
    careerHistory: Array.isArray(data.careerHistory) ? data.careerHistory : parseCareerHistoryString(data.careerHistory || ''),
    trainingHistory: Array.isArray(data.trainingHistory) ? data.trainingHistory : [],
    aspirations: Array.isArray(data.aspirations) ? data.aspirations : parseArrayString(data.aspirations || ''),
    strengths: Array.isArray(data.strengths) ? data.strengths : parseArrayString(data.strengths || ''),
    mentalWellbeingScore: data.mentalWellbeingScore || data.wellbeing,
    engagementScore: data.engagementScore || data.engagement,
    performanceScore: data.performanceScore || data.performance,
    leadershipPotential: data.leadershipPotential || data.leadership,
  };

  return employee;
}

/**
 * Parse skills from string format: "skill1:category:level; skill2:category:level"
 */
function parseSkillsString(skillsStr: string): any[] {
  if (!skillsStr) return [];
  
  const skills = skillsStr.split(';').map(s => s.trim()).filter(s => s);
  return skills.map(skill => {
    const parts = skill.split(':').map(p => p.trim());
    return {
      name: parts[0] || 'Unknown Skill',
      category: parts[1] || 'General',
      level: parseInt(parts[2]) || 3,
      lastAssessed: new Date().toISOString().split('T')[0]
    };
  });
}

/**
 * Parse career history from string
 */
function parseCareerHistoryString(historyStr: string): any[] {
  if (!historyStr) return [];
  
  const items = historyStr.split(';').map(s => s.trim()).filter(s => s);
  return items.map(item => {
    const parts = item.split('|').map(p => p.trim());
    return {
      role: parts[0] || 'Previous Role',
      department: parts[1] || 'Unknown',
      startDate: parts[2] || new Date().toISOString().split('T')[0],
      achievements: parts[3] ? parts[3].split(',').map(a => a.trim()) : []
    };
  });
}

/**
 * Parse array from comma/semicolon separated string
 */
function parseArrayString(str: string): string[] {
  if (!str) return [];
  return str.split(/[;,]/).map(s => s.trim()).filter(s => s);
}

/**
 * Generate sample CSV template
 */
export function generateCSVTemplate(): string {
  return `id,name,email,role,department,level,yearsAtPSA,skills,aspirations,strengths,performanceScore,engagementScore,mentalWellbeingScore,leadershipPotential
emp001,John Doe,john.doe@psa.com,Operations Analyst,Port Operations,L3,3,Data Analysis:Technical:4;Python:Technical:3,Move to management;Lead projects,Analytical thinking;Team collaboration,88,82,75,78
emp002,Jane Smith,jane.smith@psa.com,Senior Engineer,Engineering,L4,7,Project Management:Leadership:4;AutoCAD:Technical:5,Become technical lead,Problem solving;Technical expertise,92,85,80,85`;
}

/**
 * Generate sample JSON template (new comprehensive format)
 */
export function generateJSONTemplate(): string {
  return JSON.stringify([
    {
      "employee_id": "EMP-20001",
      "personal_info": {
        "name": "John Doe",
        "email": "john.doe@globalpsa.com",
        "office_location": "PSA Singapore",
        "languages": [
          { "language": "English", "proficiency": "Fluent" },
          { "language": "Mandarin", "proficiency": "Intermediate" }
        ]
      },
      "employment_info": {
        "job_title": "Operations Analyst",
        "department": "Port Operations",
        "unit": "Terminal Operations",
        "line_manager": "Sarah Tan",
        "in_role_since": "2022-07-01",
        "hire_date": "2021-03-15",
        "last_updated": "2025-10-19"
      },
      "skills": [
        {
          "function_area": "Operations",
          "specialization": "Terminal Operations",
          "skill_name": "Container Terminal Operations"
        },
        {
          "function_area": "Info Tech",
          "specialization": "Data Analytics",
          "skill_name": "Data Analysis"
        }
      ],
      "competencies": [
        { "name": "Stakeholder Management", "level": "Intermediate" },
        { "name": "Process Improvement", "level": "Advanced" }
      ],
      "experiences": [
        {
          "type": "Program",
          "organization": "PSA Singapore",
          "program": "Digital Transformation Initiative",
          "period": { "start": "2023-01-01", "end": "2024-06-30" },
          "focus": "Led data analytics workstream for operational efficiency improvements"
        }
      ],
      "positions_history": [
        {
          "role_title": "Operations Analyst",
          "organization": "PSA Singapore",
          "period": { "start": "2022-07-01", "end": null },
          "focus_areas": ["Data analytics", "Process optimization"],
          "key_skills_used": ["Data Analysis", "Process Improvement"]
        }
      ],
      "projects": [
        {
          "project_name": "Terminal Efficiency Dashboard",
          "role": "Lead Analyst",
          "period": { "start": "2023-03-01", "end": "2023-12-31" },
          "description": "Developed real-time operational dashboard",
          "outcomes": ["15% improvement in turnaround time", "Reduced manual reporting by 60%"]
        }
      ],
      "education": [
        {
          "degree": "Bachelor's Degree, Industrial Engineering",
          "institution": "National University of Singapore (NUS)",
          "period": { "start": "2017-08-01", "end": "2021-06-30" }
        }
      ]
    }
  ], null, 2);
}

/**
 * Generate sample Excel template
 */
export function generateExcelTemplate(): Blob {
  const workbook = XLSX.utils.book_new();
  
  const sampleData = [
    {
      id: 'emp001',
      name: 'John Doe',
      email: 'john.doe@psa.com',
      role: 'Operations Analyst',
      department: 'Port Operations',
      level: 'L3',
      yearsAtPSA: 3,
      skills: 'Data Analysis:Technical:4;Python:Technical:3',
      aspirations: 'Move to management;Lead projects',
      strengths: 'Analytical thinking;Team collaboration',
      performanceScore: 88,
      engagementScore: 82,
      mentalWellbeingScore: 75,
      leadershipPotential: 78
    },
    {
      id: 'emp002',
      name: 'Jane Smith',
      email: 'jane.smith@psa.com',
      role: 'Senior Engineer',
      department: 'Engineering',
      level: 'L4',
      yearsAtPSA: 7,
      skills: 'Project Management:Leadership:4;AutoCAD:Technical:5',
      aspirations: 'Become technical lead',
      strengths: 'Problem solving;Technical expertise',
      performanceScore: 92,
      engagementScore: 85,
      mentalWellbeingScore: 80,
      leadershipPotential: 85
    }
  ];

  const worksheet = XLSX.utils.json_to_sheet(sampleData);
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Employees');
  
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  return new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/**
 * Generate sample PDF template instructions
 */
export function generatePDFTemplateText(): string {
  return `PSA Employee Data Template

Employee ID: emp001
Name: John Doe
Email: john.doe@psa.com
Role: Operations Analyst
Department: Port Operations
Level: L3
Years at PSA: 3
Skills: Data Analysis:Technical:4;Python:Technical:3
Aspirations: Move to management;Lead projects
Strengths: Analytical thinking;Team collaboration
Performance Score: 88
Engagement Score: 82
Mental Wellbeing Score: 75
Leadership Potential: 78

---

Employee ID: emp002
Name: Jane Smith
Email: jane.smith@psa.com
Role: Senior Engineer
Department: Engineering
Level: L4
Years at PSA: 7
Skills: Project Management:Leadership:4;AutoCAD:Technical:5
Aspirations: Become technical lead
Strengths: Problem solving;Technical expertise
Performance Score: 92
Engagement Score: 85
Mental Wellbeing Score: 80
Leadership Potential: 85

---

Note: PDF files should contain employee data in one of these formats:
1. CSV format (comma-separated values)
2. JSON format (array of employee objects)
3. Structured text with key-value pairs (as shown above)`;
}