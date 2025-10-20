import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BookOpen, TrendingUp, Clock, Award, Star, Search, Play, CheckCircle2 } from "lucide-react";
import { useEmployee } from "../context/EmployeeContext";
import { Course } from "../types";

export function LearningHub() {
  const { currentEmployee, recommendedCourses, refreshRecommendations } = useEmployee();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const categories = ["all", "Technical", "Leadership", "Strategic"];
  const inProgressCourses = currentEmployee.trainingHistory.filter(t => t.status === 'in-progress');
  const completedCourses = currentEmployee.trainingHistory.filter(t => t.status === 'completed');
  
  const filteredCourses = recommendedCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="space-y-6">
      <div>
        <h1>Learning Hub</h1>
        <p className="text-muted-foreground">
          Personalized upskilling and reskilling pathways powered by AI
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === "all" ? "All" : cat}
            </Button>
          ))}
        </div>
      </div>

      <Tabs defaultValue="recommended" className="space-y-6">
        <TabsList>
          <TabsTrigger value="recommended">
            Recommended ({recommendedCourses.length})
          </TabsTrigger>
          <TabsTrigger value="inprogress">
            In Progress ({inProgressCourses.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedCourses.length})
          </TabsTrigger>
          <TabsTrigger value="paths">
            Learning Paths
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="space-y-4">
          {filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center border-dashed">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-muted rounded-full">
                  <BookOpen className="size-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="mb-2">No Recommended Courses Yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                We'll generate personalized course recommendations based on your profile
              </p>
              <Button onClick={refreshRecommendations}>
                Generate Recommendations
              </Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="inprogress" className="space-y-4">
          {inProgressCourses.map((course) => (
            <Card key={course.id} className="p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3>{course.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{course.provider}</p>
                  </div>
                  <Badge>In Progress</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Course Progress</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="size-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BookOpen className="size-4" />
                    <span>{course.category}</span>
                  </div>
                </div>

                <Button className="w-full">
                  <Play className="size-4 mr-2" />
                  Continue Learning
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedCourses.map((course) => (
            <Card key={course.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <CheckCircle2 className="size-5 text-green-500" />
                  </div>
                  <div>
                    <h3>{course.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{course.provider}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span>Completed: {course.completedDate}</span>
                      <span>{course.duration}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">View Certificate</Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="paths" className="space-y-6">
          {[
            {
              title: "Management Readiness Track",
              description: "Prepare for leadership roles with essential management skills",
              courses: 5,
              duration: "4-6 months",
              color: "blue"
            },
            {
              title: "Digital Transformation Expert",
              description: "Master AI, ML, and digital innovation for modern operations",
              courses: 6,
              duration: "6-8 months",
              color: "purple"
            },
            {
              title: "Advanced Analytics Professional",
              description: "Deep dive into data science and predictive analytics",
              courses: 4,
              duration: "3-5 months",
              color: "green"
            }
          ].map((path, idx) => (
            <Card key={idx} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="mb-2">{path.title}</h3>
                  <p className="text-sm text-muted-foreground">{path.description}</p>
                </div>
                <Badge variant="secondary">{path.duration}</Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Courses</p>
                  <p className="text-2xl">{path.courses}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="text-2xl">{path.duration.split('-')[0]}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Level</p>
                  <p className="text-2xl">Int-Adv</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Format</p>
                  <p className="text-2xl">Hybrid</p>
                </div>
              </div>

              <Button className="w-full">Enroll in Path</Button>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-sm">{course.title}</h3>
              {course.relevanceScore && course.relevanceScore >= 85 && (
                <Badge variant="secondary" className="text-xs">
                  <TrendingUp className="size-3 mr-1" />
                  {course.relevanceScore}% Match
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{course.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="text-xs">{course.category}</Badge>
          <Badge variant="outline" className="text-xs">{course.level}</Badge>
          <Badge variant="outline" className="text-xs">{course.format}</Badge>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Clock className="size-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <BookOpen className="size-4" />
            <span>{course.provider}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1" size="sm">Enroll Now</Button>
          <Button variant="outline" size="sm">Learn More</Button>
        </div>
      </div>
    </Card>
  );
}