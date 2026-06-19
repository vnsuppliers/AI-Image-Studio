import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Check, X } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight">Upgrade your workflow</h1>
        <p className="text-lg text-muted-foreground">
          Choose the plan that fits your needs. Cancel anytime.
        </p>
        
        <div className="flex items-center justify-center gap-3 pt-4">
          <Label htmlFor="billing" className={!annual ? "text-foreground font-semibold" : "text-muted-foreground"}>Monthly</Label>
          <Switch id="billing" checked={annual} onCheckedChange={setAnnual} />
          <Label htmlFor="billing" className={annual ? "text-foreground font-semibold flex items-center gap-2" : "text-muted-foreground flex items-center gap-2"}>
            Annually
            <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/20">Save 20%</Badge>
          </Label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Free Plan */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <Card className="h-full flex flex-col border-border">
            <CardHeader>
              <CardTitle className="text-xl">Hobby</CardTitle>
              <CardDescription>For personal projects and exploration.</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> 50 images per month</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Basic compression (JPG, PNG)</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Up to 4K resolution</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Max 10MB per file</li>
                <li className="flex items-center gap-3 text-muted-foreground"><X className="h-4 w-4 opacity-50" /> No batch processing</li>
                <li className="flex items-center gap-3 text-muted-foreground"><X className="h-4 w-4 opacity-50" /> No AI upscaling</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" disabled>Current Plan</Button>
            </CardFooter>
          </Card>
        </motion.div>

        {/* Pro Plan */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="h-full flex flex-col border-primary relative shadow-xl shadow-primary/10">
            <div className="absolute top-0 inset-x-0 h-1 bg-primary rounded-t-xl" />
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">Most Popular</Badge>
            
            <CardHeader>
              <CardTitle className="text-xl">Pro</CardTitle>
              <CardDescription>For professionals and freelancers.</CardDescription>
              <div className="mt-4 flex items-end gap-2">
                <div className="flex flex-col">
                  {annual && <span className="text-sm text-muted-foreground line-through decoration-destructive decoration-2 -mb-1">$29</span>}
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold">${annual ? '24' : '29'}</span>
                    <span className="text-muted-foreground ml-1">/mo</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <ul className="space-y-3 text-sm font-medium">
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Unlimited image processing</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> All formats (inc. WEBP, AVIF)</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Up to 8K resolution support</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Max 100MB per file</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Batch processing (up to 100)</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Advanced AI upscaling (2x, 4x, 8x)</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Priority email support</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full text-primary-foreground bg-primary hover:bg-primary/90">Upgrade to Pro</Button>
            </CardFooter>
          </Card>
        </motion.div>

        {/* Enterprise Plan */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="h-full flex flex-col border-border">
            <CardHeader>
              <CardTitle className="text-xl">Enterprise</CardTitle>
              <CardDescription>For high-volume teams and apps.</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">Custom</span>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Everything in Pro</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> API Access</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Custom AI models</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Dedicated account manager</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> SLA guarantee</li>
                <li className="flex items-center gap-3"><Check className="h-4 w-4 text-primary" /> Custom onboarding</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Contact Sales</Button>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}