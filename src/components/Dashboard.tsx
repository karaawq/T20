import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { TrendingUp, Target, BookOpen, Users, Award, Brain, ArrowRight } from "lucide-react";
import { useEmployee } from "../context/EmployeeContext";

interface DashboardProps {
  onNavigate: (section: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { currentEmployee, careerPathways, recommendedCourses, refreshRecommendations } = useEmployee();
  const topPathway = careerPathways.length > 0 ? careerPathways[0] : null;
  const inProgressCourses = currentEmployee.trainingHistory.filter(t => t.status === 'in-progress');
  
  // Ensure recommendations are loaded
  if (careerPathways.length === 0 && recommendedCourses.length === 0) {
    setTimeout(() => refreshRecommendations(), 0);
  }
  
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1>Welcome back, {currentEmployee.name.split(' ')[0]}</h1>
        <p className="text-muted-foreground">
          Here's your personalized career development overview
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Leadership Potential</span>
            <Brain className="size-4 text-purple-500" />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl">{currentEmployee.leadershipPotential}</span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
            <Progress value={currentEmployee.leadershipPotential} className="h-2" />
            <p className="text-xs text-muted-foreground">High potential for leadership roles</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Performance Score</span>
            <TrendingUp className="size-4 text-green-500" />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl">{currentEmployee.performanceScore}</span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
            <Progress value={currentEmployee.performanceScore} className="h-2" />
            <p className="text-xs text-muted-foreground">Exceeds expectations</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Engagement Score</span>
            <Target className="size-4 text-blue-500" />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl">{currentEmployee.engagementScore}</span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
            <Progress value={currentEmployee.engagementScore} className="h-2" />
            <p className="text-xs text-muted-foreground">Highly engaged</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Wellbeing Score</span>
            <Users className="size-4 text-orange-500" />
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl">{currentEmployee.mentalWellbeingScore}</span>
              <span className="text-sm text-muted-foreground">/100</span>
            </div>
            <Progress value={currentEmployee.mentalWellbeingScore} className="h-2" />
            <p className="text-xs text-muted-foreground">Good work-life balance</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Recommended Career Path */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="size-5 text-primary" />
              <h2 className="text-lg">Top Career Path for You</h2>
            </div>
            {topPathway && (
              <Badge variant="secondary">{topPathway.matchScore}% Match</Badge>
            )}
          </div>
          
          {topPathway ? (
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-muted-foreground">{topPathway.currentRole}</span>
                  <ArrowRight className="size-4" />
                  <span>{topPathway.targetRole}</span>
                </div>
                <p className="text-sm text-muted-foreground">Timeline: {topPathway.timeline}</p>
              </div>

              <div>
                <p className="text-sm mb-2">Skill Gaps to Close:</p>
                <div className="flex flex-wrap gap-2">
                  {topPathway.skillGaps.slice(0, 3).map((skill, idx) => (
                    <Badge key={idx} variant="outline">
                      {skill.name}
                    </Badge>
                  ))}
                  {topPathway.skillGaps.length > 3 && (
                    <Badge variant="outline">+{topPathway.skillGaps.length - 3} more</Badge>
                  )}
                </div>
              </div>

              <Button onClick={() => onNavigate('career')} className="w-full">
                View Career Pathways
              </Button>
            </div>
          ) : (
            <div className="space-y-4 text-center py-6">
              <p className="text-sm text-muted-foreground">
                Loading your personalized career pathways...
              </p>
              <Button onClick={() => onNavigate('data')} variant="outline">
                Upload Employee Data
              </Button>
            </div>
          )}
        </Card>

        {/* Learning Progress */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="size-5 text-primary" />
              <h2 className="text-lg">Active Learning</h2>
            </div>
            <Badge>{inProgressCourses.length} In Progress</Badge>
          </div>

          <div className="space-y-4">
            {inProgressCourses.map((course) => (
              <div key={course.id} className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm">{course.title}</p>
                    <p className="text-xs text-muted-foreground">{course.duration}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">65%</Badge>
                </div>
                <Progress value={65} className="h-1.5" />
              </div>
            ))}

            <div className="pt-2">
              <p className="text-sm mb-3">Recommended for You:</p>
              <div className="space-y-2">
                {recommendedCourses.slice(0, 2).map((course) => (
                  <div key={course.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <p className="text-sm">{course.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">{course.category}</Badge>
                        <span className="text-xs text-muted-foreground">{course.duration}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {course.relevanceScore}% Match
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <Button onClick={() => onNavigate('learning')} variant="outline" className="w-full">
              View All Learning Paths
            </Button>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card 
          className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('opportunities')}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <Users className="size-5 text-blue-500" />
            </div>
            <h3>Internal Opportunities</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            4 new roles match your profile
          </p>
          <Button variant="ghost" size="sm" className="w-full">
            Explore Roles
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('mentorship')}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Users className="size-5 text-purple-500" />
            </div>
            <h3>Find a Mentor</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Connect with experienced leaders
          </p>
          <Button variant="ghost" size="sm" className="w-full">
            View Mentors
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('recognition')}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-orange-500/10 rounded-lg">
              <Award className="size-5 text-orange-500" />
            </div>
            <h3>Give Recognition</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Celebrate your colleagues' achievements
          </p>
          <Button variant="ghost" size="sm" className="w-full">
            Send Recognition
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </Card>
      </div>
    </div>
  );
}