# PSA Career Development Platform - Dynamic Employee Data

## Overview

The PSA Career Development Platform now supports dynamic employee data upload and personalized AI-powered recommendations. You can upload employee data files (CSV or JSON) and the system will automatically generate customized career pathways, course recommendations, internal opportunities, and mentor matches for each employee.

## How to Use Dynamic Employee Data

### 1. Navigate to Data Upload
- Click on **"Upload Data"** in the sidebar menu
- This takes you to the Employee Data Management page

### 2. Upload Employee Files

#### Supported Formats
- **CSV** (Comma-Separated Values)
- **JSON** (JavaScript Object Notation)

#### Required Fields
The following fields are required for each employee:
- `id` - Unique employee identifier
- `name` - Full name
- `email` - Email address
- `role` - Current job title
- `department` - Department name
- `level` - Career level (e.g., L1, L2, L3, etc.)

#### Optional Fields (Recommended)
- `yearsAtPSA` - Years of experience at PSA
- `skills` - Employee skills with proficiency levels
- `aspirations` - Career goals and aspirations
- `strengths` - Key strengths
- `performanceScore` - Performance rating (0-100)
- `engagementScore` - Engagement level (0-100)
- `mentalWellbeingScore` - Wellbeing score (0-100)
- `leadershipPotential` - Leadership potential score (0-100)

### 3. File Format Examples

#### CSV Format
```csv
id,name,email,role,department,level,yearsAtPSA,skills,aspirations,strengths,performanceScore,engagementScore,mentalWellbeingScore,leadershipPotential
emp001,John Doe,john.doe@psa.com,Operations Analyst,Port Operations,L3,3,Data Analysis:Technical:4;Python:Technical:3,Move to management;Lead projects,Analytical thinking;Team collaboration,88,82,75,78
emp002,Jane Smith,jane.smith@psa.com,Senior Engineer,Engineering,L4,7,Project Management:Leadership:4;AutoCAD:Technical:5,Become technical lead,Problem solving;Technical expertise,92,85,80,85
```

**Skills Format in CSV:**
- Format: `SkillName:Category:Level`
- Separate multiple skills with semicolons
- Example: `Data Analysis:Technical:4;Python:Technical:3;Leadership:Leadership:3`

**Career History Format in CSV:**
- Format: `Role|Department|StartDate|Achievements`
- Separate multiple positions with semicolons
- Example: `Analyst|Operations|2020-01-01|Led project,Received award`

#### JSON Format
```json
[
  {
    "id": "emp001",
    "name": "John Doe",
    "email": "john.doe@psa.com",
    "role": "Operations Analyst",
    "department": "Port Operations",
    "level": "L3",
    "yearsAtPSA": 3,
    "skills": [
      { "name": "Data Analysis", "category": "Technical", "level": 4 },
      { "name": "Python", "category": "Technical", "level": 3 }
    ],
    "careerHistory": [
      {
        "role": "Junior Analyst",
        "department": "Operations",
        "startDate": "2020-01-01",
        "endDate": "2022-12-31",
        "achievements": ["Led automation project", "Received excellence award"]
      }
    ],
    "aspirations": ["Move to management", "Lead projects"],
    "strengths": ["Analytical thinking", "Team collaboration"],
    "performanceScore": 88,
    "engagementScore": 82,
    "mentalWellbeingScore": 75,
    "leadershipPotential": 78
  }
]
```

### 4. Download Templates
- Click **"Download CSV Template"** or **"Download JSON Template"** for a pre-formatted template
- Fill in your employee data using the template format
- Upload the completed file

### 5. Switch Between Employees
- After uploading multiple employees, they appear in the **"Loaded Employees"** sidebar
- Click on any employee card to switch to their profile
- All recommendations update automatically

## How Recommendations Work

The platform uses an AI-powered recommendation engine that analyzes each employee's profile to generate:

### Career Pathways
Generated based on:
- Current role and level
- Skill profile and gaps
- Career aspirations
- Years of experience
- Leadership potential scores

Match scores indicate how well the pathway aligns with the employee's profile (0-100%).

### Course Recommendations
Personalized based on:
- Identified skill gaps
- Career pathway requirements
- Learning history
- Role requirements
- Aspiration alignment

Relevance scores show how beneficial each course is for the employee's development.

### Internal Opportunities
Matched using:
- Role alignment with career goals
- Skill match analysis
- Department preferences
- Experience level
- Performance indicators

### Mentor Matches
Suggested based on:
- Career path alignment
- Skill development needs
- Department relevance
- Mentor expertise areas
- Leadership aspirations

## Recommendation Algorithm

The system analyzes multiple factors:

1. **Skills Analysis**
   - Current skill levels vs. required levels
   - Skill categories (Technical, Leadership, Strategic, etc.)
   - Gap identification

2. **Career Trajectory**
   - Years of experience
   - Current vs. target roles
   - Career progression history

3. **Aspirations Matching**
   - Keywords in aspirations
   - Goal alignment with pathways
   - Interest areas

4. **Performance Metrics**
   - Performance scores
   - Leadership potential
   - Engagement levels
   - Wellbeing indicators

5. **Match Scoring**
   - Algorithms calculate compatibility percentages
   - Higher scores indicate better alignment
   - Multiple weighted factors combined

## Features

### Employee Context Management
- Global state management for employee data
- Automatic recommendation refresh on employee switch
- Support for multiple employees in memory

### Data Validation
- File parsing with error reporting
- Missing field warnings
- Duplicate employee detection
- Format validation

### Dynamic Updates
- Real-time recommendation generation
- Instant profile switching
- Automatic data synchronization

## Use Cases

1. **HR Planning**: Upload entire team data to identify development needs
2. **Career Counseling**: Load individual profiles for personalized guidance sessions
3. **Succession Planning**: Analyze leadership potential across employees
4. **Skills Gap Analysis**: Identify organization-wide training needs
5. **Mobility Planning**: Match employees to internal opportunities

## Tips for Best Results

1. **Complete Profiles**: Include as many optional fields as possible for better recommendations
2. **Detailed Skills**: Provide comprehensive skill lists with accurate proficiency levels
3. **Clear Aspirations**: Specific career goals yield more relevant pathways
4. **Regular Updates**: Refresh employee data periodically to reflect growth
5. **Accurate Scores**: Ensure performance and potential scores are current

## Privacy & Security Notes

- All data processing happens in the browser (client-side)
- No employee data is sent to external servers
- Data persists only in browser session
- Consider using anonymized IDs for sensitive data
- Do not upload actual PII in production demos

## Future Enhancements

To persist data and enable advanced features, consider connecting to Supabase:
- Permanent storage of employee profiles
- Historical tracking of development
- Team-wide analytics
- Secure file storage
- Real-time collaboration
- Advanced AI models with server-side processing

---

**For Support**: Refer to the in-app help or consult the platform documentation
