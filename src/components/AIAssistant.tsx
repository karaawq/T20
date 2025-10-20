import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";
import { ScrollArea } from "./ui/scroll-area";
import { Bot, Send, Sparkles, Heart, TrendingUp, BookOpen } from "lucide-react";
import { ChatMessage } from "../types";

const suggestedQuestions = [
  { text: "What skills should I develop for my next role?", type: "career" as const },
  { text: "How can I improve my work-life balance?", type: "wellbeing" as const },
  { text: "What courses would help me transition to management?", type: "learning" as const },
  { text: "How do I become a better mentor to my team?", type: "career" as const }
];

const aiResponses: Record<string, string> = {
  skills: "Based on your profile and career aspirations, I recommend focusing on these key skills:\n\n1. **Strategic Planning** - Essential for your target role as Operations Manager. Consider the 'Strategic Leadership Program' offered by PSA Academy.\n\n2. **Change Management** - Critical for leading transformation initiatives. The Change Management Certification would be highly beneficial.\n\n3. **Budget Management** - A gap identified in your profile. I recommend the 'Financial Management for Non-Finance Managers' course.\n\nYou're already strong in data analysis and process optimization - great foundations to build upon!",
  
  balance: "I understand work-life balance is important. Here are some personalized suggestions:\n\n• Your current wellbeing score is 78/100, which is good but has room for improvement.\n\n• Consider using your PSA wellness benefits - you haven't booked your quarterly wellness session yet.\n\n• With your workload, try blocking 'focus time' in your calendar to reduce meeting fatigue.\n\n• Your engagement score (85) is high, but remember to take your full leave allocation.\n\nWould you like me to connect you with PSA's Employee Assistance Program for additional support?",
  
  courses: "Great question! For your transition to management, here's a personalized learning path:\n\n**Priority 1: Leadership Foundation**\n• Strategic Leadership Program (8 weeks, PSA Academy) - 95% relevance to your goals\n\n**Priority 2: Change Management**\n• Change Management Certification (6 weeks) - Essential for managing teams through transformation\n\n**Priority 3: Financial Acumen**\n• Financial Management for Non-Finance Managers (4 weeks)\n\nI've noticed you're already enrolled in 'AI for Business Leaders' - excellent choice! This will differentiate you in the digital transformation space.",
  
  mentor: "Excellent initiative! Here's how to be an effective mentor:\n\n• **Share your expertise**: You have strong data analysis and process optimization skills - these are valuable to junior team members.\n\n• **Listen actively**: Your stakeholder management score shows you're good at this already.\n\n• **Set clear goals**: Help mentees define specific, achievable objectives.\n\n• **Regular check-ins**: Monthly 30-minute sessions work well.\n\nI've identified 3 junior analysts in Port Operations who could benefit from your mentorship. Would you like me to suggest a match?",
  
  default: "I'm here to help you with career development, learning recommendations, wellbeing support, and more! Some things I can assist with:\n\n• Career pathway planning\n• Skill gap analysis\n• Course recommendations\n• Internal opportunity matching\n• Mentor connections\n• Wellbeing resources\n\nWhat would you like to explore today?"
};

export function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your AI Career Assistant. I'm here to support your professional development, wellbeing, and growth at PSA. How can I help you today?",
      timestamp: new Date(),
      type: 'general'
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
      type: 'general'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let responseContent = aiResponses.default;
      const lowerText = messageText.toLowerCase();
      
      if (lowerText.includes('skill') || lowerText.includes('develop')) {
        responseContent = aiResponses.skills;
      } else if (lowerText.includes('balance') || lowerText.includes('wellbeing') || lowerText.includes('wellness')) {
        responseContent = aiResponses.balance;
      } else if (lowerText.includes('course') || lowerText.includes('learning') || lowerText.includes('training')) {
        responseContent = aiResponses.courses;
      } else if (lowerText.includes('mentor')) {
        responseContent = aiResponses.mentor;
      }

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
        type: 'career'
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getTypeIcon = (type?: string) => {
    switch (type) {
      case 'career':
        return <TrendingUp className="size-3" />;
      case 'wellbeing':
        return <Heart className="size-3" />;
      case 'learning':
        return <BookOpen className="size-3" />;
      default:
        return <Sparkles className="size-3" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Bot className="size-6 text-primary" />
          <h1>AI Career Assistant</h1>
        </div>
        <p className="text-muted-foreground">
          Get personalized guidance on career development, learning, and wellbeing
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <Card className="lg:col-span-2 flex flex-col h-[600px]">
          <div className="p-4 border-b">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Bot className="size-5 text-primary" />
              </div>
              <div>
                <p>PSA Career AI</p>
                <p className="text-xs text-muted-foreground">Always here to help</p>
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <Avatar className="size-8 shrink-0">
                    <div className={`w-full h-full flex items-center justify-center ${
                      message.role === 'user' ? 'bg-primary' : 'bg-primary/10'
                    }`}>
                      {message.role === 'user' ? (
                        <span className="text-xs text-primary-foreground">SC</span>
                      ) : (
                        <Bot className="size-4 text-primary" />
                      )}
                    </div>
                  </Avatar>
                  <div
                    className={`flex-1 space-y-2 ${
                      message.role === 'user' ? 'items-end' : ''
                    }`}
                  >
                    <div
                      className={`inline-block max-w-[85%] p-3 rounded-lg ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground ml-auto'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {message.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                      {message.type && message.type !== 'general' && (
                        <Badge variant="outline" className="text-xs">
                          {getTypeIcon(message.type)}
                          <span className="ml-1">{message.type}</span>
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <Avatar className="size-8">
                    <div className="w-full h-full flex items-center justify-center bg-primary/10">
                      <Bot className="size-4 text-primary" />
                    </div>
                  </Avatar>
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask me anything about your career, learning, or wellbeing..."
                className="min-h-[60px] resize-none"
              />
              <Button 
                onClick={() => handleSend()} 
                disabled={!input.trim() || isTyping}
                className="shrink-0"
              >
                <Send className="size-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Suggestions Sidebar */}
        <div className="space-y-4">
          <Card className="p-4">
            <h3 className="mb-3">Quick Questions</h3>
            <div className="space-y-2">
              {suggestedQuestions.map((q, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-3 px-3"
                  onClick={() => handleSend(q.text)}
                >
                  <div className="flex items-start gap-2">
                    {getTypeIcon(q.type)}
                    <span className="text-sm">{q.text}</span>
                  </div>
                </Button>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="mb-3">What I Can Help With</h3>
            <div className="space-y-3">
              {[
                { icon: TrendingUp, title: "Career Planning", desc: "Personalized pathways & goals" },
                { icon: BookOpen, title: "Learning Paths", desc: "Course recommendations" },
                { icon: Heart, title: "Wellbeing", desc: "Work-life balance support" },
                { icon: Sparkles, title: "Insights", desc: "Performance & potential analysis" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                    <item.icon className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
