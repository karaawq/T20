import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Users, Star, TrendingUp, MessageSquare, Calendar, CheckCircle2 } from "lucide-react";
import { useEmployee } from "../context/EmployeeContext";

export function MentorshipHub() {
  const { mentorMatches, refreshRecommendations } = useEmployee();
  const [selectedMentor, setSelectedMentor] = useState<string | null>(null);
  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [message, setMessage] = useState("");
  
  // Mock current mentorships for demo
  const currentMentorships = [
    {
      mentor: { name: "Dr. Michael Tan", role: "Director of Operations" },
      since: "2024-06-01",
      sessions: 3,
      nextSession: "2024-10-25"
    }
  ];

  const handleRequestMentorship = () => {
    setShowRequestDialog(false);
    setMessage("");
    setSelectedMentor(null);
    // In a real app, this would send the request
  };
  
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Users className="size-6 text-primary" />
          <h1>Mentorship Hub</h1>
        </div>
        <p className="text-muted-foreground">
          Connect with experienced leaders for career guidance and development
        </p>
      </div>

      <Tabs defaultValue="find" className="space-y-6">
        <TabsList>
          <TabsTrigger value="find">Find a Mentor</TabsTrigger>
          <TabsTrigger value="active">
            My Mentorships ({currentMentorships.length})
          </TabsTrigger>
          <TabsTrigger value="insights">Mentorship Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="find" className="space-y-4">
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="size-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1">AI-Matched Mentors</h3>
                <p className="text-sm text-muted-foreground">
                  Based on your career goals and skill development needs, we've identified mentors 
                  who can best support your growth journey.
                </p>
              </div>
            </div>
          </Card>

          {mentorMatches.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {mentorMatches.map((mentor) => (
                <Card key={mentor.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <Avatar className="size-12">
                          <div className="w-full h-full flex items-center justify-center bg-primary/10">
                            <span className="text-sm">
                              {mentor.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </Avatar>
                        <div>
                          <h3 className="text-sm mb-1">{mentor.name}</h3>
                          <p className="text-sm text-muted-foreground">{mentor.role}</p>
                          <p className="text-xs text-muted-foreground">{mentor.department}</p>
                        </div>
                      </div>
                      {mentor.matchScore && (
                        <Badge variant="secondary">
                          {mentor.matchScore}% Match
                        </Badge>
                      )}
                    </div>

                    <div>
                      <p className="text-sm mb-2">Expertise:</p>
                      <div className="flex flex-wrap gap-2">
                        {mentor.expertise.map((exp, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {exp}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Star className="size-4 fill-yellow-400 text-yellow-400" />
                        <span>{mentor.yearsAtPSA} years at PSA</span>
                      </div>
                      <Badge 
                        variant={mentor.availability === 'available' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {mentor.availability === 'available' ? 'Available' : 'Limited Spots'}
                      </Badge>
                    </div>

                    <Button 
                      className="w-full"
                      onClick={() => {
                        setSelectedMentor(mentor.id);
                        setShowRequestDialog(true);
                      }}
                      disabled={mentor.availability === 'unavailable'}
                    >
                      Request Mentorship
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center border-dashed">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-muted rounded-full">
                  <Users className="size-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="mb-2">No Mentor Matches Yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                We'll generate mentor recommendations based on your profile
              </p>
              <Button onClick={refreshRecommendations}>
                Generate Recommendations
              </Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          {currentMentorships.map((mentorship, idx) => (
            <Card key={idx} className="p-6">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar className="size-16">
                      <div className="w-full h-full flex items-center justify-center bg-primary/10">
                        <span>
                          {mentorship.mentor.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </Avatar>
                    <div>
                      <h3 className="mb-1">{mentorship.mentor.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{mentorship.mentor.role}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          Active since {new Date(mentorship.since).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </Badge>
                        <Badge className="text-xs bg-green-500">
                          <CheckCircle2 className="size-3 mr-1" />
                          Active
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Sessions Completed</p>
                    <p className="text-2xl">{mentorship.sessions}</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Next Session</p>
                    <p className="text-sm">
                      {new Date(mentorship.nextSession).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Focus Areas</p>
                    <p className="text-sm">Leadership, Strategy</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm">Recent Topics Discussed</h3>
                  <div className="space-y-2">
                    {[
                      { date: '2024-10-10', topic: 'Stakeholder management in complex projects' },
                      { date: '2024-09-15', topic: 'Transitioning from analyst to leadership role' },
                      { date: '2024-08-20', topic: 'Building strategic thinking capabilities' }
                    ].map((session, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 border rounded-lg">
                        <Calendar className="size-4 text-muted-foreground mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm">{session.topic}</p>
                          <p className="text-xs text-muted-foreground mt-1">{session.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1">
                    <MessageSquare className="size-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Calendar className="size-4 mr-2" />
                    Schedule Session
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          <Card className="p-6 border-dashed">
            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <div className="p-3 bg-muted rounded-full">
                  <Users className="size-6 text-muted-foreground" />
                </div>
              </div>
              <div>
                <h3>Looking for more guidance?</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with additional mentors to expand your network and perspectives
                </p>
              </div>
              <Button onClick={() => document.querySelector('[value="find"]')?.dispatchEvent(new Event('click', { bubbles: true }))}>
                Find Another Mentor
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Sessions</p>
                <p className="text-3xl">3</p>
                <p className="text-xs text-muted-foreground">+2 from last quarter</p>
              </div>
            </Card>
            <Card className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Active Mentorships</p>
                <p className="text-3xl">1</p>
                <p className="text-xs text-muted-foreground">Avg. 3 sessions per mentor</p>
              </div>
            </Card>
            <Card className="p-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Skills Developed</p>
                <p className="text-3xl">5</p>
                <p className="text-xs text-muted-foreground">Through mentorship guidance</p>
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h3 className="mb-4">Mentorship Impact</h3>
            <div className="space-y-4">
              <div className="p-4 bg-accent rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-sm mb-1">Leadership Skill Development</p>
                    <p className="text-xs text-muted-foreground">
                      Your leadership potential increased by 7 points since starting mentorship with Dr. Michael Tan
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-accent rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-sm mb-1">Strategic Thinking Growth</p>
                    <p className="text-xs text-muted-foreground">
                      Mentorship discussions have directly contributed to your strategic planning improvements
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-accent rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="text-sm mb-1">Network Expansion</p>
                    <p className="text-xs text-muted-foreground">
                      Gained introductions to 3 senior leaders through mentor connections
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Mentorship</DialogTitle>
            <DialogDescription>
              Tell your potential mentor why you'd like to connect and what you hope to learn.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="I'm interested in developing my leadership skills and would value your guidance on..."
              className="min-h-[120px]"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRequestDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRequestMentorship}>
              Send Request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
