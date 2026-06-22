import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, MessageSquare, PlayCircle, Zap, Code, HelpCircle, Send, ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useState, useRef, useEffect } from "react";

const resourceCards = [
  {
    title: "Getting Started",
    desc: "Basic tutorials and UI overview",
    icon: PlayCircle,
    article: "Welcome to AI Image Studio! Start by uploading an image in the Studio tab. Choose a goal (Sharpen, Compress, Upscale, Resize, or Convert), adjust the settings, and click Generate. Your processed image will appear in the before/after slider — drag it to compare, then download.",
  },
  {
    title: "AI Models Guide",
    desc: "Learn which upscale model to use",
    icon: Zap,
    article: "Use 2× for screen images and social media. Use 4× for print-ready assets where detail matters. Use 8× only for thumbnails or very small sources — output quality depends on the source. Sharpen applies a convolution kernel directly in your browser — no data leaves your device.",
  },
  {
    title: "Format Reference",
    desc: "WEBP vs AVIF detailed comparison",
    icon: BookOpen,
    article: "WEBP: excellent browser support (95%+), ~30% smaller than JPEG, great for web. AVIF: newest standard, ~50% smaller than JPEG, slightly slower to encode. Use WEBP for safe cross-browser delivery; use AVIF when your audience is on modern browsers and file size is critical.",
  },
  {
    title: "API Documentation",
    desc: "Integration guides for Enterprise",
    icon: Code,
    article: "The REST API is available on Enterprise plans. Authenticate with a Bearer token. POST /api/v1/process with a multipart form containing your image and a JSON config body. See the full OpenAPI spec in your Enterprise dashboard after activating the API key.",
  },
  {
    title: "Billing & Plans",
    desc: "Invoices, upgrades, and usage limits",
    icon: HelpCircle,
    article: "Hobby: 50 images/month free. Pro: $24/mo (annual) or $29/mo, unlimited images, batch up to 100, all formats. Enterprise: custom pricing, SLA, dedicated support. Credits reset on the 1st of each month. Download invoices from the Pricing page at any time.",
  },
  {
    title: "Community Forum",
    desc: "Connect with other creators",
    icon: MessageSquare,
    article: "Join thousands of designers and developers sharing tips, presets, and feedback. Visit community.ai-image-studio.app to post questions, browse tutorials, and vote on upcoming features. New members get a 30-day Pro trial as a welcome gift.",
  },
];

interface ChatMessage {
  from: "ai" | "user";
  text: string;
}

const aiReplies = [
  "Great question! On your Pro plan, you can process up to 100 images per batch and files up to 100MB each.",
  "Sure! AVIF gives the best compression ratios (50-70% over JPEG), while WEBP offers the broadest browser support. Both are lossless-quality options.",
  "The sharpening filter runs entirely in your browser using a Canvas convolution kernel — your image never leaves your device.",
  "You can download your processed image directly from the Studio after generation. History stores results for 30 days.",
  "For 8K upscaling, upload a source at least 1080p for the best results. The AI fills in realistic detail based on the surrounding pixels.",
  "Your credits reset on the 1st of each month. Check the Dashboard overview card for your exact reset date.",
];

export default function Support() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: "ai", text: "Hello! I'm the Studio Assistant. How can I help you optimize your images today?" },
    { from: "user", text: "What's the maximum file size for AVIF conversion?" },
    { from: "ai", text: "On your Pro plan, you can convert files up to 100MB to AVIF format. The output will typically be 50-70% smaller than the original JPEG!" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    const text = chatInput.trim();
    if (!text) return;
    const userMsg: ChatMessage = { from: "user", text };
    const aiMsg: ChatMessage = {
      from: "ai",
      text: aiReplies[Math.floor(Math.random() * aiReplies.length)],
    };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setTimeout(() => setMessages((prev) => [...prev, aiMsg]), 900);
  };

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
        <h1 className="text-3xl font-bold tracking-tight">Support &amp; Resources</h1>
        <p className="text-muted-foreground mt-1">Get help, read documentation, and learn how to master the studio.</p>
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resourceCards.map((item, i) => (
          <div key={i}>
            <Card
              className="hover:border-primary/50 transition-colors cursor-pointer bg-card"
              onClick={() => setExpandedCard(expandedCard === i ? null : i)}
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <item.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </div>
                <ExternalLink className={`h-4 w-4 text-muted-foreground transition-transform ${expandedCard === i ? "rotate-45" : ""}`} />
              </CardHeader>
              <CardContent>
                <CardDescription>{item.desc}</CardDescription>
              </CardContent>
            </Card>

            {expandedCard === i && (
              <div className="mt-2 rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm text-foreground leading-relaxed">
                {item.article}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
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
                  placeholder="Describe your issue in detail…"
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

        {/* Live Chat */}
        <Card className="border-border bg-muted/30 h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
              </span>
              Live Chat
            </CardTitle>
            <CardDescription>Chat with our AI assistant for instant answers.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col min-h-[320px]">
            <div className="flex-1 border border-border rounded-md bg-background p-4 mb-4 flex flex-col gap-4 overflow-y-auto max-h-[260px]">
              {messages.map((msg, idx) => (
                msg.from === "ai" ? (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground flex-shrink-0 text-xs font-bold">
                      AI
                    </div>
                    <div className="bg-muted p-3 rounded-lg rounded-tl-none text-sm max-w-[80%]">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div key={idx} className="flex items-start gap-3 flex-row-reverse">
                    <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground flex-shrink-0 text-xs font-bold">
                      AC
                    </div>
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg rounded-tr-none text-sm max-w-[80%]">
                      {msg.text}
                    </div>
                  </div>
                )
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="flex gap-2">
              <Input
                placeholder="Type your question…"
                className="bg-background"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
              />
              <Button size="icon" variant="secondary" onClick={sendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
