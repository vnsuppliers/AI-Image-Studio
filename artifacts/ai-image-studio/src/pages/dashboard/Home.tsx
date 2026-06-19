import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Image, HardDrive, Download, Coins, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useState } from "react";

const chartData = [
  { name: 'Mon', images: 42 },
  { name: 'Tue', images: 85 },
  { name: 'Wed', images: 104 },
  { name: 'Thu', images: 121 },
  { name: 'Fri', images: 90 },
  { name: 'Sat', images: 145 },
  { name: 'Sun', images: 203 },
];

const recentActivity = [
  { id: 1, name: "hero-banner-v2.jpg", action: "Enhanced & Compressed", time: "10 mins ago", size: "1.2 MB -> 450 KB" },
  { id: 2, name: "product-gallery.zip", action: "Batch Processed (24 items)", time: "2 hours ago", size: "14.5 MB -> 4.2 MB" },
  { id: 3, name: "profile-shot.png", action: "Background Removed", time: "4 hours ago", size: "3.1 MB -> 1.1 MB" },
  { id: 4, name: "social-media-pack", action: "Resized for IG, TW, LI", time: "Yesterday", size: "5.4 MB -> 2.1 MB" },
];

function AnimatedCounter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const stepTime = duration / steps;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count.toLocaleString()}</span>;
}

export default function Home() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground mt-1">Welcome back, Alex. Here's your workspace activity.</p>
        </div>
        <Link href="/dashboard/studio">
          <Button size="lg" className="shadow-lg shadow-primary/20">
            <Sparkles className="mr-2 h-4 w-4" /> Open Studio
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Images Processed", icon: Image, value: 1247, label: "Total lifetime" },
          { title: "Storage Used", icon: HardDrive, value: 3.2, label: "GB / 50 GB", isFloat: true },
          { title: "Downloads", icon: Download, value: 896, label: "Past 30 days" },
          { title: "Credits Remaining", icon: Coins, value: 2500, label: "Resets in 12 days" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stat.isFloat ? stat.value : <AnimatedCounter value={stat.value as number} />}
                  {stat.isFloat && " GB"}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Processing Volume (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorImages" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="images" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorImages)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <Link href="/dashboard/history">
              <Button variant="ghost" size="sm" className="text-xs">View all</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded bg-muted/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Image className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.name}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                    <p className="text-xs text-primary">{activity.size}</p>
                  </div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-primary/5 border-primary/20 hover:border-primary/50 transition-colors cursor-pointer" onClick={() => window.location.href = '/dashboard/studio'}>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">Batch Compression</h3>
              <p className="text-sm text-muted-foreground">Compress up to 100 images</p>
            </div>
            <ArrowRight className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => window.location.href = '/dashboard/studio'}>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">AI Upscaling</h3>
              <p className="text-sm text-muted-foreground">Enhance resolution by 4x</p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
          </CardContent>
        </Card>
        <Card className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => window.location.href = '/dashboard/studio'}>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold mb-1">Format Conversion</h3>
              <p className="text-sm text-muted-foreground">Convert folders to WEBP</p>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}