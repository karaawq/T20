import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { LineChart, Line, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Brain, TrendingUp, Target, Users, Sparkles, Award } from "lucide-react";
import { currentEmployee } from "../data/mockData";

const performanceTrend = [
  { month: 'Apr', performance: 85, engagement: 82, leadership: 75 },
  { month: 'May', performance: 87, engagement: 83, leadership: 77 },
  { month: 'Jun', performance: 88, engagement: 84, leadership: 78 },
  { month: 'Jul', performance: 90, engagement: 84, leadership: 80 },
  { month: 'Aug', performance: 91, engagement: 85, leadership: 81 },
  { month: 'Sep', performance: 92, engagement: 85, leadership: 82 },
];

const leadershipDimensions = [
  { dimension: 'Strategic Thinking', score: 85, benchmark: 75 },
  { dimension: 'Team Leadership', score: 80, benchmark: 75 },
  { dimension: 'Decision Making', score: 88, benchmark: 75 },
  { dimension: 'Innovation', score: 82, benchmark: 75 },
  { dimension: 'Communication', score: 86, benchmark: 75 },
  { dimension: 'Adaptability', score: 84, benchmark: 75 },
];

const radarData = [
  { skill: 'Strategic', current: 80, required: 95 },
  { skill: 'Technical', current: 85, required: 80 },
  { skill: 'Leadership', current: 78, required: 90 },
  { skill: 'Operational', current: 90, required: 85 },
  { skill: 'Innovation', current: 75, required: 85 },
  { skill: 'Collaboration', current: 88, required: 85 },
];

export function LeadershipPotential() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Brain className="size-6 text-primary" />
          <h1>Leadership Potential Analysis</h1>
        </div>
        <p className="text-muted-foreground">
          AI-driven insights based on performance, behavior, and engagement data
        </p>
      </div>

      {/* Overall Score */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 to-purple-500/5">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="mb-2">Your Leadership Potential Score</h2>
            <p className="text-sm text-muted-foreground">
              Based on 12-month performance, behavioral patterns, and engagement metrics
            </p>
          </div>
          <Badge className="bg-purple-500">Top 15%</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-muted"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - (currentEmployee.leadershipPotential || 0) / 100)}`}
                    className="text-primary transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl">{currentEmployee.leadershipPotential}</span>
                  <span className="text-xs text-muted-foreground">/100</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm">Leadership Potential</p>
              <p className="text-xs text-muted-foreground">High readiness for leadership roles</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Target className="size-4 text-blue-500" />
                  <span className="text-sm">Performance Excellence</span>
                </div>
                <span className="text-sm">{currentEmployee.performanceScore}/100</span>
              </div>
              <Progress value={currentEmployee.performanceScore} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-green-500" />
                  <span className="text-sm">Team Engagement</span>
                </div>
                <span className="text-sm">{currentEmployee.engagementScore}/100</span>
              </div>
              <Progress value={currentEmployee.engagementScore} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-purple-500" />
                  <span className="text-sm">Innovation Index</span>
                </div>
                <span className="text-sm">82/100</span>
              </div>
              <Progress value={82} className="h-2" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="size-4 text-orange-500" />
                  <span className="text-sm">Growth Trajectory</span>
                </div>
                <span className="text-sm">88/100</span>
              </div>
              <Progress value={88} className="h-2" />
            </div>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList>
          <TabsTrigger value="trends">Performance Trends</TabsTrigger>
          <TabsTrigger value="dimensions">Leadership Dimensions</TabsTrigger>
          <TabsTrigger value="skills">Skills Profile</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="trends">
          <Card className="p-6">
            <h3 className="mb-6">6-Month Performance Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[70, 100]} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="performance" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  name="Performance"
                />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Engagement"
                />
                <Line 
                  type="monotone" 
                  dataKey="leadership" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  name="Leadership Potential"
                />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-sm text-muted-foreground mt-4">
              Consistent upward trajectory across all metrics. Leadership potential increased by 9% over 6 months.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="dimensions">
          <Card className="p-6">
            <h3 className="mb-6">Leadership Competency Assessment</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={leadershipDimensions} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="dimension" type="category" width={150} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="hsl(var(--primary))" name="Your Score" />
                <Bar dataKey="benchmark" fill="#94a3b8" name="PSA Benchmark" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="size-4 text-green-500" />
                  <span>Key Strengths</span>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Decision Making (88/100)</li>
                  <li>• Communication (86/100)</li>
                  <li>• Strategic Thinking (85/100)</li>
                </ul>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="size-4 text-orange-500" />
                  <span>Development Areas</span>
                </div>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Team Leadership (80/100)</li>
                  <li>• Innovation (82/100)</li>
                  <li>• Adaptability (84/100)</li>
                </ul>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="skills">
          <Card className="p-6">
            <h3 className="mb-6">Current vs. Required Skills (Management Role)</h3>
            <div className="flex justify-center">
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="skill" />
                  <PolarRadiusAxis domain={[0, 100]} />
                  <Radar 
                    name="Current Level" 
                    dataKey="current" 
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.3} 
                  />
                  <Radar 
                    name="Required Level" 
                    dataKey="required" 
                    stroke="#10b981" 
                    fill="#10b981" 
                    fillOpacity={0.3} 
                  />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <Card className="p-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Brain className="size-5 text-purple-500" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">AI-Generated Insights</h3>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <div className="p-4 bg-accent rounded-lg">
                    <p className="mb-2">
                      <span className="text-foreground">Leadership Readiness:</span> Your data indicates 
                      high readiness for management roles. You demonstrate consistent performance excellence (92/100) 
                      and strong engagement (85/100).
                    </p>
                  </div>
                  
                  <div className="p-4 bg-accent rounded-lg">
                    <p className="mb-2">
                      <span className="text-foreground">Growth Pattern:</span> Your leadership potential 
                      has grown by 9% over the past 6 months, outpacing 78% of your peer group. This 
                      upward trajectory suggests strong development momentum.
                    </p>
                  </div>

                  <div className="p-4 bg-accent rounded-lg">
                    <p className="mb-2">
                      <span className="text-foreground">Key Differentiator:</span> Your decision-making 
                      capability (88/100) significantly exceeds the PSA benchmark. This, combined with your 
                      analytical strengths, positions you well for strategic leadership roles.
                    </p>
                  </div>

                  <div className="p-4 bg-accent rounded-lg">
                    <p className="mb-2">
                      <span className="text-foreground">Recommendation:</span> Focus on developing team 
                      leadership skills through mentoring and small project leadership. Consider the Strategic 
                      Leadership Program to accelerate your readiness for Operations Manager roles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-4">Predicted Career Trajectory</h3>
            <div className="space-y-4">
              {[
                { timeline: "6-12 months", role: "Senior Operations Analyst → Team Lead", probability: 85 },
                { timeline: "12-18 months", role: "Team Lead → Operations Manager", probability: 72 },
                { timeline: "24-36 months", role: "Operations Manager → Senior Manager", probability: 58 }
              ].map((prediction, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">{prediction.role}</p>
                      <p className="text-xs text-muted-foreground">{prediction.timeline}</p>
                    </div>
                    <Badge variant="outline">{prediction.probability}% probability</Badge>
                  </div>
                  <Progress value={prediction.probability} className="h-2" />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
