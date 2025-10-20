import { useState } from "react";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { Avatar } from "./components/ui/avatar";
import { Badge } from "./components/ui/badge";
import { LayoutDashboard, TrendingUp, BookOpen, Brain, Users, Briefcase, Award, MessageSquare, User, Settings, Upload } from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { CareerPathways } from "./components/CareerPathways";
import { AIAssistant } from "./components/AIAssistant";
import { LearningHub } from "./components/LearningHub";
import { LeadershipPotential } from "./components/LeadershipPotential";
import { MentorshipHub } from "./components/MentorshipHub";
import { RecognitionHub } from "./components/RecognitionHub";
import { InternalOpportunities } from "./components/InternalOpportunities";
import { EmployeeDataUpload } from "./components/EmployeeDataUpload";
import { EmployeeProvider, useEmployee } from "./context/EmployeeContext";

type Section = 'dashboard' | 'career' | 'learning' | 'leadership' | 'assistant' | 'mentorship' | 'recognition' | 'opportunities' | 'profile' | 'data';

const menuItems = [
  { id: 'dashboard' as Section, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'data' as Section, label: 'Upload Data', icon: Upload },
  { id: 'career' as Section, label: 'Career Pathways', icon: TrendingUp },
  { id: 'learning' as Section, label: 'Learning Hub', icon: BookOpen },
  { id: 'leadership' as Section, label: 'Leadership Potential', icon: Brain },
  { id: 'assistant' as Section, label: 'AI Assistant', icon: MessageSquare },
  { id: 'mentorship' as Section, label: 'Mentorship', icon: Users },
  { id: 'opportunities' as Section, label: 'Opportunities', icon: Briefcase },
  { id: 'recognition' as Section, label: 'Recognition', icon: Award },
];

function AppSidebar({ activeSection, onNavigate }: { activeSection: Section; onNavigate: (section: Section) => void }) {
  const { currentEmployee } = useEmployee();
  
  return (
    <Sidebar>
      <SidebarContent>
        {/* Header */}
        <SidebarGroup>
          <div className="px-4 py-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground">PSA</span>
              </div>
              <div>
                <h2 className="text-sm">PSA Career AI</h2>
                <p className="text-xs text-muted-foreground">Employee Development</p>
              </div>
            </div>
            
            {/* User Profile */}
            <div className="flex items-center gap-3 p-3 bg-accent rounded-lg">
              <Avatar className="size-10">
                <div className="w-full h-full flex items-center justify-center bg-primary/10">
                  <span className="text-sm">
                    {currentEmployee.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{currentEmployee.name}</p>
                <p className="text-xs text-muted-foreground truncate">{currentEmployee.role}</p>
              </div>
            </div>
          </div>
        </SidebarGroup>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => onNavigate(item.id)}
                    isActive={activeSection === item.id}
                  >
                    <item.icon className="size-4" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Quick Stats */}
        <SidebarGroup>
          <SidebarGroupLabel>Quick Stats</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="px-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Leadership Score</span>
                <Badge variant="secondary">{currentEmployee.leadershipPotential}/100</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Performance</span>
                <Badge variant="secondary">{currentEmployee.performanceScore}/100</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Active Courses</span>
                <Badge variant="secondary">1</Badge>
              </div>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Footer */}
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => onNavigate('profile')}>
                  <User className="size-4" />
                  <span>Profile</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Settings className="size-4" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function ProfileSection() {
  const { currentEmployee } = useEmployee();
  
  return (
    <div className="space-y-6">
      <div>
        <h1>My Profile</h1>
        <p className="text-muted-foreground">View and manage your profile information</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 border rounded-lg">
          <h3 className="mb-4">Personal Information</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name</span>
              <span>{currentEmployee.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email</span>
              <span>{currentEmployee.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Department</span>
              <span>{currentEmployee.department}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Level</span>
              <span>{currentEmployee.level}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Years at PSA</span>
              <span>{currentEmployee.yearsAtPSA}</span>
            </div>
          </div>
        </div>
        <div className="p-6 border rounded-lg">
          <h3 className="mb-4">Career Aspirations</h3>
          <div className="space-y-2">
            {currentEmployee.aspirations.map((asp, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                <span className="text-sm">{asp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveSection} />;
      case 'career':
        return <CareerPathways />;
      case 'learning':
        return <LearningHub />;
      case 'leadership':
        return <LeadershipPotential />;
      case 'assistant':
        return <AIAssistant />;
      case 'mentorship':
        return <MentorshipHub />;
      case 'recognition':
        return <RecognitionHub />;
      case 'opportunities':
        return <InternalOpportunities />;
      case 'profile':
        return <ProfileSection />;
      case 'data':
        return <EmployeeDataUpload />;
      default:
        return <Dashboard onNavigate={setActiveSection} />;
    }
  };

  return (
    <SidebarProvider>
      <EmployeeProvider>
        <div className="flex min-h-screen w-full">
          <AppSidebar activeSection={activeSection} onNavigate={setActiveSection} />
          <main className="flex-1 overflow-auto">
            <div className="sticky top-0 z-10 bg-background border-b">
              <div className="flex items-center gap-4 p-4">
                <SidebarTrigger />
                <div className="flex-1">
                  <h1 className="text-sm">
                    {menuItems.find(m => m.id === activeSection)?.label || 'Dashboard'}
                  </h1>
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8">
              {renderContent()}
            </div>
          </main>
        </div>
      </EmployeeProvider>
    </SidebarProvider>
  );
}