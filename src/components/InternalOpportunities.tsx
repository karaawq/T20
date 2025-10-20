import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Briefcase, MapPin, Clock, TrendingUp, Search, Filter, Send, BookmarkPlus } from "lucide-react";
import { useEmployee } from "../context/EmployeeContext";

export function InternalOpportunities() {
  const { internalOpportunities, refreshRecommendations } = useEmployee();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOpp, setSelectedOpp] = useState<string | null>(null);
  const [showApplyDialog, setShowApplyDialog] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");

  const filteredOpportunities = internalOpportunities.filter(opp =>
    opp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    opp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApply = () => {
    setShowApplyDialog(false);
    setCoverLetter("");
    setSelectedOpp(null);
    // In a real app, this would submit the application
  };

  const selectedOpportunity = internalOpportunities.find(o => o.id === selectedOpp);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="size-6 text-primary" />
          <h1>Internal Opportunities</h1>
        </div>
        <p className="text-muted-foreground">
          Explore roles matched to your profile and career aspirations
        </p>
      </div>

      {/* Search */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by role or department..."
            className="pl-9"
          />
        </div>
        <Button variant="outline">
          <Filter className="size-4 mr-2" />
          Filter
        </Button>
      </div>

      <Tabs defaultValue="recommended" className="space-y-6">
        <TabsList>
          <TabsTrigger value="recommended">
            Recommended ({filteredOpportunities.length})
          </TabsTrigger>
          <TabsTrigger value="all">
            All Openings
          </TabsTrigger>
          <TabsTrigger value="saved">
            Saved
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="space-y-4">
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="size-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="mb-1">AI-Matched Opportunities</h3>
                <p className="text-sm text-muted-foreground">
                  These roles align with your skills, experience, and career goals. Match scores 
                  are calculated based on your profile and development pathway.
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-4">
            {filteredOpportunities.length > 0 ? filteredOpportunities.map((opp) => (
              <Card key={opp.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3>{opp.role}</h3>
                        <Badge variant="secondary">
                          <TrendingUp className="size-3 mr-1" />
                          {opp.matchScore}% Match
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{opp.department}</p>
                    </div>
                    <Badge 
                      variant={opp.type === 'permanent' ? 'default' : 'outline'}
                      className="capitalize"
                    >
                      {opp.type}
                    </Badge>
                  </div>

                  {/* Details */}
                  <p className="text-sm">{opp.description}</p>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="size-4" />
                      <span>{opp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-4" />
                      <span>Posted {new Date(opp.postedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    </div>
                  </div>

                  {/* Match Breakdown */}
                  {opp.matchScore >= 80 && (
                    <div className="p-4 bg-accent rounded-lg">
                      <p className="text-sm mb-2">Why this matches your profile:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Aligns with your target career pathway</li>
                        <li>• Matches {Math.floor(opp.matchScore * 0.8)}% of your current skills</li>
                        <li>• Supports your aspiration for {opp.type === 'permanent' ? 'role advancement' : 'diverse experience'}</li>
                        {opp.department.includes('Digital') && (
                          <li>• Connects to your interest in digital transformation</li>
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button 
                      className="flex-1"
                      onClick={() => {
                        setSelectedOpp(opp.id);
                        setShowApplyDialog(true);
                      }}
                    >
                      <Send className="size-4 mr-2" />
                      Apply Now
                    </Button>
                    <Button variant="outline">
                      <BookmarkPlus className="size-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline">View Details</Button>
                  </div>
                </div>
              </Card>
            )) : (
              <Card className="p-12 text-center border-dashed">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-muted rounded-full">
                    <Briefcase className="size-8 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="mb-2">No Opportunities Yet</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  We'll generate matched opportunities based on your profile
                </p>
                <Button onClick={refreshRecommendations}>
                  Generate Recommendations
                </Button>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <Card className="p-12 text-center border-dashed">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-muted rounded-full">
                <Briefcase className="size-8 text-muted-foreground" />
              </div>
            </div>
            <h3 className="mb-2">All Internal Openings</h3>
            <p className="text-sm text-muted-foreground">
              View all available positions across PSA
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="saved" className="space-y-4">
          <Card className="p-12 text-center border-dashed">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-muted rounded-full">
                <BookmarkPlus className="size-8 text-muted-foreground" />
              </div>
            </div>
            <h3 className="mb-2">No saved opportunities yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Save interesting roles to review later
            </p>
            <Button 
              variant="outline"
              onClick={() => document.querySelector('[value="recommended"]')?.dispatchEvent(new Event('click', { bubbles: true }))}
            >
              Browse Opportunities
            </Button>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Apply for Position</DialogTitle>
            <DialogDescription>
              {selectedOpportunity && (
                <span>
                  {selectedOpportunity.role} - {selectedOpportunity.department}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          {selectedOpportunity && (
            <div className="space-y-4">
              <div className="p-4 bg-accent rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="size-4 text-primary" />
                  <span className="text-sm">Your Profile Match: {selectedOpportunity.matchScore}%</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your skills and experience align well with this role's requirements.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm">Why are you interested in this opportunity?</label>
                <Textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Share your motivation and how this role aligns with your career goals..."
                  className="min-h-[150px]"
                />
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <h4 className="text-sm mb-2">Your Application Includes:</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>✓ Current role and experience at PSA</li>
                  <li>✓ Skills profile and assessments</li>
                  <li>✓ Training and development history</li>
                  <li>✓ Performance and leadership scores</li>
                </ul>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApplyDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleApply} disabled={!coverLetter.trim()}>
              <Send className="size-4 mr-2" />
              Submit Application
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}