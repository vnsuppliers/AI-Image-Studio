import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, MessageSquare, PlayCircle, Zap, Code, HelpCircle, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function Support() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: "Our support team will get back to you within 24 hours.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-10 pb-20">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Support & Resources</h1>
        <p className="text-muted-foreground mt-1">Get help, read documentation, and learn how to master the studio.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Getting Started", desc: "Basic tutorials and UI overview", icon: PlayCircle },
          { title: "AI Models Guide", desc: "Learn which upscale model to use", icon: Zap },
          { title: "Format Reference", desc: "WEBP vs AVIF detailed comparison", icon: BookOpen },
          { title: "API Documentation", desc: "Integration guides for Enterprise", icon: Code },
          { title: "Billing & Plans", desc: "Invoices, upgrades, and usage limits", icon: HelpCircle },
          { title: "Community Forum", desc: "Connect with other creators", icon: MessageSquare },
        ].map((item, i) => (
          <Card key={i} className="hover:border-primary/50 transition-colors cursor-pointer bg-card">
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                <item.icon className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{item.desc}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-border h-full">
          <CardHeader>
            <CardTitle>Contact Support</CardTitle>
            <CardDescription>Need help? Send us a message directly.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="e.g. Issue with 8x upscaler" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Describe your issue in detail..." 
                  className="min-h-[150px] resize-y" 
                  required 
                />
              </div>
              <Button type="submit" className="w-full">
                <Send className="mr-2 h-4 w-4" /> Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-border bg-muted/30 h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Live Chat
            </CardTitle>
            <CardDescription>Chat with our AI assistant for instant answers.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col min-h-[300px]">
            <div className="flex-1 border border-border rounded-md bg-background p-4 mb-4 flex flex-col gap-4 overflow-y-auto">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground flex-shrink-0 text-xs font-bold">
                  AI
                </div>
                <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm max-w-[80%]">
                  Hello! I'm the Studio Assistant. How can I help you optimize your images today?
                </div>
              </div>
              
              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground flex-shrink-0 text-xs font-bold">
                  AC
                </div>
                <div className="bg-primary text-primary-foreground p-3 rounded-lg rounded-tr-none text-sm max-w-[80%]">
                  What's the maximum file size for AVIF conversion?
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground flex-shrink-0 text-xs font-bold">
                  AI
                </div>
                <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm max-w-[80%]">
                  On your Pro plan, you can convert files up to 100MB to AVIF format. The output file size will be significantly smaller, typically saving 50-70% over standard JPEGs!
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Input placeholder="Type your question..." className="bg-background" />
              <Button size="icon" variant="secondary"><Send className="h-4 w-4" /></Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}