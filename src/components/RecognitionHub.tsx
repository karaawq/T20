import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar } from "./ui/avatar";
import { Textarea } from "./ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Award, Heart, Send, TrendingUp, Users, Sparkles } from "lucide-react";
import { recognitions, psaValues, currentEmployee } from "../data/mockData";

export function RecognitionHub() {
  const [showSendDialog, setShowSendDialog] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");

  const handleSendRecognition = () => {
    setShowSendDialog(false);
    setSelectedValue("");
    setRecipient("");
    setMessage("");
    // In a real app, this would send the recognition
  };

  const receivedRecognitions = recognitions.filter(r => r.toEmployee === currentEmployee.name);
  const sentRecognitions = recognitions.filter(r => r.fromEmployee === currentEmployee.name);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Award className="size-6 text-primary" />
          <h1>Recognition & Feedback</h1>
        </div>
        <p className="text-muted-foreground">
          Celebrate achievements and align with PSA's core values
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Received</span>
            <Award className="size-4 text-yellow-500" />
          </div>
          <p className="text-3xl">{receivedRecognitions.length}</p>
          <p className="text-xs text-muted-foreground">This quarter</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Given</span>
            <Heart className="size-4 text-red-500" />
          </div>
          <p className="text-3xl">{sentRecognitions.length}</p>
          <p className="text-xs text-muted-foreground">This quarter</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Top Value</span>
            <Sparkles className="size-4 text-purple-500" />
          </div>
          <p className="text-lg">Excellence</p>
          <p className="text-xs text-muted-foreground">Most recognized for</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Impact Score</span>
            <TrendingUp className="size-4 text-green-500" />
          </div>
          <p className="text-3xl">92</p>
          <p className="text-xs text-muted-foreground">Recognition impact</p>
        </Card>
      </div>

      <Button onClick={() => setShowSendDialog(true)} className="w-full md:w-auto" size="lg">
        <Send className="size-4 mr-2" />
        Send Recognition
      </Button>

      <Tabs defaultValue="received" className="space-y-6">
        <TabsList>
          <TabsTrigger value="received">
            Received ({receivedRecognitions.length})
          </TabsTrigger>
          <TabsTrigger value="sent">
            Sent ({sentRecognitions.length})
          </TabsTrigger>
          <TabsTrigger value="team">
            Team Feed
          </TabsTrigger>
        </TabsList>

        <TabsContent value="received" className="space-y-4">
          {receivedRecognitions.map((recognition) => (
            <Card key={recognition.id} className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="size-12 shrink-0">
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <span className="text-sm">
                      {recognition.fromEmployee.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </Avatar>
                <div className="flex-1 space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{recognition.fromEmployee}</span>
                      <span className="text-sm text-muted-foreground">recognized you for</span>
                      <Badge className="bg-yellow-500">
                        <Award className="size-3 mr-1" />
                        {recognition.value}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(recognition.date).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="p-4 bg-accent rounded-lg">
                    <p className="text-sm">{recognition.message}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Heart className="size-3 mr-1" />
                      Thank
                    </Button>
                    <Button variant="outline" size="sm">
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="sent" className="space-y-4">
          {sentRecognitions.length === 0 ? (
            <Card className="p-12 text-center border-dashed">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-muted rounded-full">
                  <Award className="size-8 text-muted-foreground" />
                </div>
              </div>
              <h3 className="mb-2">No recognitions sent yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Start celebrating your colleagues' achievements
              </p>
              <Button onClick={() => setShowSendDialog(true)}>
                Send Your First Recognition
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {sentRecognitions.map((recognition) => (
                <Card key={recognition.id} className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="size-12 shrink-0">
                      <div className="w-full h-full flex items-center justify-center bg-primary/10">
                        <span className="text-sm">
                          {recognition.toEmployee.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-muted-foreground">You recognized</span>
                        <span className="font-medium">{recognition.toEmployee}</span>
                        <span className="text-sm text-muted-foreground">for</span>
                        <Badge variant="outline">{recognition.value}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">
                        {new Date(recognition.date).toLocaleDateString()}
                      </p>
                      <p className="text-sm">{recognition.message}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <Users className="size-5 text-primary mt-0.5" />
              <div>
                <h3 className="mb-1">Team Recognition Feed</h3>
                <p className="text-sm text-muted-foreground">
                  See how your team members are living PSA's values
                </p>
              </div>
            </div>
          </Card>

          {[
            { from: "Lisa Wang", to: "Team", value: "Innovation", message: "Amazing work on the digital transformation initiative! The team's creativity exceeded expectations.", date: "2024-10-18" },
            { from: "Michael Tan", to: "Operations Team", value: "Collaboration", message: "Outstanding cross-functional collaboration during the Q3 optimization project.", date: "2024-10-17" },
            { from: "Raj Kumar", to: "Sarah Chen", value: "Excellence", message: "Sarah's data analysis skills continue to impress. Great mentorship to junior team members!", date: "2024-10-15" }
          ].map((item, idx) => (
            <Card key={idx} className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="size-12 shrink-0">
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <span className="text-sm">
                      {item.from.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-medium">{item.from}</span>
                      <span className="text-sm text-muted-foreground">recognized</span>
                      <span className="font-medium">{item.to}</span>
                      <span className="text-sm text-muted-foreground">for</span>
                      <Badge variant="outline">{item.value}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(item.date).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <p className="text-sm">{item.message}</p>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      <Dialog open={showSendDialog} onOpenChange={setShowSendDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Send Recognition</DialogTitle>
            <DialogDescription>
              Celebrate a colleague's achievement and reinforce PSA's core values
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Recognize</Label>
              <Input
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Employee name or team"
              />
            </div>

            <div className="space-y-2">
              <Label>PSA Value</Label>
              <Select value={selectedValue} onValueChange={setSelectedValue}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a PSA value" />
                </SelectTrigger>
                <SelectContent>
                  {psaValues.map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Your Message</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe what they did and why it matters..."
                className="min-h-[120px]"
              />
              <p className="text-xs text-muted-foreground">
                Be specific about their contribution and impact
              </p>
            </div>

            <div className="p-4 bg-accent rounded-lg">
              <h4 className="text-sm mb-2">Recognition Tips</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Be specific about what they did</li>
                <li>• Explain the positive impact of their actions</li>
                <li>• Connect their behavior to PSA values</li>
                <li>• Send recognition promptly after the achievement</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSendDialog(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSendRecognition}
              disabled={!recipient || !selectedValue || !message}
            >
              <Send className="size-4 mr-2" />
              Send Recognition
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
