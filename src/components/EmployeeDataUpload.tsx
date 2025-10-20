import { useState, useRef } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Alert } from './ui/alert';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Upload, FileText, Download, Users, AlertCircle, CheckCircle2, X, FileSpreadsheet, FileJson } from 'lucide-react';
import { useEmployee } from '../context/EmployeeContext';
import { 
  parseCSV, 
  parseJSON, 
  parseExcel, 
  parsePDF, 
  generateCSVTemplate, 
  generateJSONTemplate, 
  generateExcelTemplate,
  generatePDFTemplateText 
} from '../utils/dataParser';

export function EmployeeDataUpload() {
  const { addEmployees, allEmployees, currentEmployee, switchEmployee } = useEmployee();
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error' | 'loading'>('idle');
  const [uploadMessage, setUploadMessage] = useState('');
  const [uploadedCount, setUploadedCount] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadStatus('loading');
    setUploadMessage('Processing file...');
    setErrors([]);

    try {
      let result;

      if (file.name.endsWith('.csv')) {
        const text = await file.text();
        result = parseCSV(text);
      } else if (file.name.endsWith('.json')) {
        const text = await file.text();
        result = parseJSON(text);
      } else if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
        result = await parseExcel(file);
      } else if (file.name.endsWith('.pdf')) {
        result = await parsePDF(file);
      } else {
        setUploadStatus('error');
        setUploadMessage('Please upload a CSV, JSON, Excel (.xlsx/.xls), or PDF file');
        return;
      }

      if (result.errors.length > 0) {
        setErrors(result.errors);
      }

      if (result.employees.length > 0) {
        addEmployees(result.employees);
        setUploadedCount(result.employees.length);
        setUploadStatus('success');
        setUploadMessage(`Successfully uploaded ${result.employees.length} employee(s) from ${file.name}`);
      } else {
        setUploadStatus('error');
        setUploadMessage('No valid employee data found in file');
      }
    } catch (error) {
      setUploadStatus('error');
      setUploadMessage(error instanceof Error ? error.message : 'Error uploading file');
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const downloadTemplate = (type: 'csv' | 'json' | 'excel' | 'pdf') => {
    if (type === 'csv') {
      const content = generateCSVTemplate();
      const blob = new Blob([content], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'employee_template.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (type === 'json') {
      const content = generateJSONTemplate();
      const blob = new Blob([content], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'employee_template.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (type === 'excel') {
      const blob = generateExcelTemplate();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'employee_template.xlsx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (type === 'pdf') {
      const content = generatePDFTemplateText();
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'employee_template_guide.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Upload className="size-6 text-primary" />
          <h1>Employee Data Management</h1>
        </div>
        <p className="text-muted-foreground">
          Upload employee data files (CSV, JSON, Excel, or PDF) to generate personalized recommendations dynamically
        </p>
        <div className="mt-2 p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            💡 <span>New comprehensive JSON format supported! Download the template below to see the complete data structure including skills, competencies, experiences, projects, and education history.</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <Card className="lg:col-span-2 p-6 space-y-6">
          <div>
            <h3 className="mb-4">Upload Employee Data</h3>
            
            <div className="border-2 border-dashed rounded-lg p-8 text-center space-y-4">
              <div className="flex justify-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Upload className="size-8 text-primary" />
                </div>
              </div>
              
              <div>
                <p className="mb-2">Drag and drop or click to upload</p>
                <p className="text-sm text-muted-foreground">
                  Supports CSV, JSON, Excel (.xlsx/.xls), and PDF files
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.json,.xlsx,.xls,.pdf"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              
              <Button 
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadStatus === 'loading'}
              >
                <Upload className="size-4 mr-2" />
                {uploadStatus === 'loading' ? 'Processing...' : 'Choose File'}
              </Button>
            </div>

            {/* Upload Status */}
            {uploadStatus === 'loading' && (
              <Alert className="mt-4 border-blue-500/50 bg-blue-500/10">
                <div className="flex items-center gap-2">
                  <div className="size-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  <p className="text-blue-500">{uploadMessage}</p>
                </div>
              </Alert>
            )}

            {uploadStatus === 'success' && (
              <Alert className="mt-4 border-green-500/50 bg-green-500/10">
                <CheckCircle2 className="size-4 text-green-500" />
                <div className="ml-2">
                  <p className="text-green-500">{uploadMessage}</p>
                </div>
              </Alert>
            )}

            {uploadStatus === 'error' && (
              <Alert className="mt-4 border-red-500/50 bg-red-500/10">
                <AlertCircle className="size-4 text-red-500" />
                <div className="ml-2">
                  <p className="text-red-500">{uploadMessage}</p>
                </div>
              </Alert>
            )}

            {/* Errors */}
            {errors.length > 0 && (
              <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/50 rounded-lg">
                <div className="flex items-start gap-2 mb-2">
                  <AlertCircle className="size-4 text-yellow-500 mt-0.5" />
                  <p className="text-sm text-yellow-500">
                    Warnings ({errors.length})
                  </p>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 ml-6">
                  {errors.slice(0, 5).map((error, idx) => (
                    <li key={idx}>• {error}</li>
                  ))}
                  {errors.length > 5 && (
                    <li>• ... and {errors.length - 5} more</li>
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* File Format Guide */}
          <div>
            <h3 className="mb-3">File Format Guide & Templates</h3>
            <Tabs defaultValue="csv" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="csv">CSV</TabsTrigger>
                <TabsTrigger value="json">JSON</TabsTrigger>
                <TabsTrigger value="excel">Excel</TabsTrigger>
                <TabsTrigger value="pdf">PDF</TabsTrigger>
              </TabsList>
              
              <TabsContent value="csv" className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Required columns: id, name, email, role, department, level
                </p>
                <div className="bg-muted p-3 rounded text-xs font-mono overflow-x-auto">
                  <pre>id,name,email,role,department,level,yearsAtPSA,skills
emp001,John Doe,john@psa.com,Analyst,Operations,L3,3,Data Analysis:Technical:4</pre>
                </div>
                <p className="text-xs text-muted-foreground">
                  Skills format: "SkillName:Category:Level" separated by semicolons
                </p>
                <Button variant="outline" size="sm" onClick={() => downloadTemplate('csv')}>
                  <Download className="size-4 mr-2" />
                  Download CSV Template
                </Button>
              </TabsContent>
              
              <TabsContent value="json" className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  JSON array of employee objects with comprehensive data structure
                </p>
                <div className="bg-muted p-3 rounded text-xs font-mono overflow-x-auto max-h-64">
                  <pre>{`[{
  "employee_id": "EMP-20001",
  "personal_info": {
    "name": "John Doe",
    "email": "john.doe@globalpsa.com",
    "office_location": "PSA Singapore",
    "languages": [
      {"language": "English", "proficiency": "Fluent"}
    ]
  },
  "employment_info": {
    "job_title": "Operations Analyst",
    "department": "Port Operations",
    "unit": "Terminal Operations",
    "line_manager": "Sarah Tan",
    "in_role_since": "2022-07-01",
    "hire_date": "2021-03-15"
  },
  "skills": [
    {
      "function_area": "Operations",
      "specialization": "Terminal Operations",
      "skill_name": "Container Terminal Operations"
    }
  ],
  "competencies": [
    {"name": "Stakeholder Management", "level": "Intermediate"}
  ],
  "experiences": [...],
  "positions_history": [...],
  "projects": [...],
  "education": [...]
}]`}</pre>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  ℹ️ Supports both new comprehensive format (shown above) and legacy simple format
                </p>
                <Button variant="outline" size="sm" onClick={() => downloadTemplate('json')}>
                  <Download className="size-4 mr-2" />
                  Download JSON Template
                </Button>
              </TabsContent>

              <TabsContent value="excel" className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Excel spreadsheet with headers in first row
                </p>
                <div className="bg-muted p-3 rounded space-y-2">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="size-5 text-green-600" />
                    <p className="text-sm">Excel workbook (.xlsx)</p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Same column structure as CSV: id, name, email, role, department, level, etc.
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={() => downloadTemplate('excel')}>
                  <Download className="size-4 mr-2" />
                  Download Excel Template
                </Button>
              </TabsContent>

              <TabsContent value="pdf" className="space-y-3">
                <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-3 mb-3">
                  <p className="text-sm text-yellow-700">
                    ⚠️ PDF support is limited. For best results, please use CSV, JSON, or Excel formats.
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  PDF can contain data in CSV, JSON, or structured text format
                </p>
                <div className="bg-muted p-3 rounded text-xs font-mono overflow-x-auto max-h-40">
                  <pre>{`Employee ID: emp001
Name: John Doe
Email: john@psa.com
Role: Analyst
Department: Operations
Level: L3
Years at PSA: 3
---`}</pre>
                </div>
                <p className="text-xs text-muted-foreground">
                  Note: PDFs work best when they contain tabular data or structured key-value pairs. If you encounter issues, please convert to CSV, JSON, or Excel format.
                </p>
                <Button variant="outline" size="sm" onClick={() => downloadTemplate('pdf')}>
                  <Download className="size-4 mr-2" />
                  Download PDF Guide
                </Button>
              </TabsContent>
            </Tabs>
          </div>
        </Card>

        {/* Current Employees Sidebar */}
        <div className="space-y-4">
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Users className="size-4 text-primary" />
              <h3>Loaded Employees</h3>
            </div>
            
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {allEmployees.map((employee) => (
                <button
                  key={employee.id}
                  onClick={() => switchEmployee(employee.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    currentEmployee.id === employee.id
                      ? 'bg-primary/10 border-primary'
                      : 'bg-muted/50 border-transparent hover:bg-muted'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{employee.name}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {employee.role}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {employee.level}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {employee.yearsAtPSA}y
                        </Badge>
                      </div>
                    </div>
                    {currentEmployee.id === employee.id && (
                      <CheckCircle2 className="size-4 text-primary shrink-0" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {allEmployees.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="size-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No employees loaded</p>
              </div>
            )}
          </Card>

          <Card className="p-4">
            <h3 className="mb-3">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Employees</span>
                <Badge>{allEmployees.length}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Last Upload</span>
                <span className="text-sm">
                  {uploadedCount > 0 ? `${uploadedCount} added` : 'None'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current View</span>
                <Badge variant="outline">{currentEmployee.name.split(' ')[0]}</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}