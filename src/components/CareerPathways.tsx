import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ArrowRight, CheckCircle2, Circle, TrendingUp, BookOpen, Briefcase } from "lucide-react";
import { useEmployee } from "../context/EmployeeContext";

export function CareerPathways() {
  const { careerPathways, recommendedCourses, internalOpportunities, refreshRecommendations } = useEmployee();
  
  return (
    <div className="space-y-6">
      <div>
        <h1>Your Career Pathways</h1>
        <p className="text-muted-foreground">
          AI-powered recommendations based on your skills, aspirations, and PSA opportunities
        </p>
      </div>

      <Tabs defaultValue="pathways" className="space-y-6">
        <TabsList>
          <TabsTrigger value="pathways">Career Paths</TabsTrigger>
          <TabsTrigger value="skills">Skills Analysis</TabsTrigger>
          <TabsTrigger value="roadmap">Development Roadmap</TabsTrigger>
        </TabsList>

        <TabsContent value="pathways" className="space-y-6">
          {careerPathways.length > 0 ? careerPathways.map((pathway) => (
            <Card key={pathway.id} className="p-6">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h2>{pathway.title}</h2>
                      <Badge variant="secondary" className="text-sm">
                        <TrendingUp className="size-3 mr-1" />
                        {pathway.matchScore}% Match
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-sm">{pathway.currentRole}</span>
                      <ArrowRight className="size-4" />
                      <span className="text-sm">{pathway.targetRole}</span>
                    </div>
                  </div>
                  <Badge variant="outline">{pathway.timeline}</Badge>
                </div>

                {/* Progress Visualization */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Current Skills Match</p>
                    <Progress value={pathway.matchScore} className="h-2" />
                    <p className="text-xs text-muted-foreground">{pathway.matchScore}% of required skills</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Skills to Develop</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl">{pathway.skillGaps.length}</span>
                      <span className="text-sm text-muted-foreground">skill gaps</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Estimated Timeline</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl">{pathway.timeline.split('-')[0]}</span>
                      <span className="text-sm text-muted-foreground">months minimum</span>
                    </div>
                  </div>
                </div>

                {/* Required Skills */}
                <div>
                  <h3 className="text-sm mb-3">Required Skills</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pathway.requiredSkills.map((skill, idx) => {
                      const hasSkill = pathway.skillGaps.findIndex(s => s.name === skill.name) === -1;
                      return (
                        <div key={idx} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            {hasSkill ? (
                              <CheckCircle2 className="size-4 text-green-500" />
                            ) : (
                              <Circle className="size-4 text-muted-foreground" />
                            )}
                            <div>
                              <p className="text-sm">{skill.name}</p>
                              <p className="text-xs text-muted-foreground">{skill.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map((level) => (
                                <div
                                  key={level}
                                  className={`w-2 h-4 rounded-sm ${
                                    level <= skill.level ? 'bg-primary' : 'bg-muted'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recommended Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="size-4 text-primary" />
                      <h3 className="text-sm">Recommended Courses</h3>
                    </div>
                    <div className="space-y-2">
                      {recommendedCourses
                        .filter(c => 
                          pathway.skillGaps.some(sg => 
                            c.title.toLowerCase().includes(sg.name.toLowerCase().split(' ')[0])
                          )
                        )
                        .slice(0, 2)
                        .map((course) => (
                          <div key={course.id} className="p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                            <p className="text-sm mb-1">{course.title}</p>
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary" className="text-xs">{course.duration}</Badge>
                              <Badge variant="outline" className="text-xs">{course.format}</Badge>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Briefcase className="size-4 text-primary" />
                      <h3 className="text-sm">Internal Opportunities</h3>
                    </div>
                    <div className="space-y-2">
                      {internalOpportunities
                        .filter(opp => opp.role === pathway.targetRole || opp.matchScore > 80)
                        .slice(0, 2)
                        .map((opp) => (
                          <div key={opp.id} className="p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                            <div className="flex items-start justify-between mb-1">
                              <p className="text-sm">{opp.role}</p>
                              <Badge variant="outline" className="text-xs">{opp.matchScore}%</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{opp.department}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1">Start This Pathway</Button>
                  <Button variant="outline">View Details</Button>
                </div>
              </div>
            </Card>
          )) : (
            <Card className="p-12 text-center border-dashed">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-muted rounded-full">
                  <TrendingUp className="size-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="mb-2">No Career Pathways Yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Upload employee data to generate personalized career pathways
              </p>
              <Button onClick={refreshRecommendations}>
                Generate Recommendations
              </Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <Card className="p-6">
            <h2 className="mb-6">Your Skills Profile</h2>
            
            <div className="space-y-6">
              {careerPathways.length > 0 && ['Technical', 'Leadership', 'Strategic', 'Operational'].map((category) => {
                const categorySkills = careerPathways[0].requiredSkills.filter(
                  s => s.category === category
                );
                
                return (
                  <div key={category}>
                    <h3 className="text-sm mb-3">{category} Skills</h3>
                    <div className="space-y-3">
                      {categorySkills.map((skill, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{skill.name}</span>
                            <span className="text-xs text-muted-foreground">
                              Level {skill.level}/5
                            </span>
                          </div>
                          <Progress value={skill.level * 20} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-6">
          <Card className="p-6">
            <h2 className="mb-6">18-Month Development Roadmap</h2>
            
            <div className="space-y-8">
              {[
                {
                  period: 'Months 1-6',
                  title: 'Foundation Building',
                  items: [
                    'Complete Strategic Leadership Program',
                    'Shadow current Operations Manager',
                    'Lead 2 cross-functional projects',
                    'Attend monthly leadership forums'
                  ]
                },
                {
                  period: 'Months 7-12',
                  title: 'Skill Development',
                  items: [
                    'Complete Change Management Certification',
                    'Build budget management skills',
                    'Mentor 2 junior team members',
                    'Present at department leadership meeting'
                  ]
                },
                {
                  period: 'Months 13-18',
                  title: 'Transition & Application',
                  items: [
                    'Apply for internal management positions',
                    'Lead major transformation initiative',
                    'Complete 360-degree leadership assessment',
                    'Participate in succession planning discussions'
                  ]
                }
              ].map((phase, idx) => (
                <div key={idx} className="relative pl-8 pb-8 border-l-2 border-primary/20 last:pb-0">
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary" />
                  <div>
                    <Badge className="mb-2">{phase.period}</Badge>
                    <h3 className="mb-3">{phase.title}</h3>
                    <ul className="space-y-2">
                      {phase.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="size-4 text-muted-foreground mt-0.5" />
                          <span className="text-sm text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}