import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Command, Sparkles, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Sparkles, title: "AI-powered processing", desc: "Sharpen, compress, upscale and convert — all in your browser." },
  { icon: Zap, title: "Lightning fast", desc: "Canvas-native processing. No upload delays, no queues." },
  { icon: Shield, title: "Privacy first", desc: "Images never leave your device. 100% client-side." },
];

export default function Login() {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left — form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:flex-none lg:w-[480px] xl:w-[540px] border-r border-border">
        <div className="mx-auto w-full max-w-sm">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-12"
          >
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <Command className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">AI Image Studio</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold tracking-tight mb-2">Welcome back</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Enter your credentials to access your workspace.
            </p>

            <div className="space-y-6">
              <Button
                variant="outline"
                className="w-full h-11"
                onClick={() => { window.location.href = "/dashboard"; }}
              >
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Continue with Google
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or continue with email</span>
                </div>
              </div>

              <form
                className="space-y-4"
                onSubmit={(e) => { e.preventDefault(); window.location.href = "/dashboard"; }}
              >
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input id="email" type="email" autoComplete="email" placeholder="name@example.com" className="h-11" required />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link href="/forgot-password">
                      <span className="text-sm font-medium text-primary hover:underline cursor-pointer">Forgot password?</span>
                    </Link>
                  </div>
                  <Input id="password" type="password" autoComplete="current-password" className="h-11" required />
                </div>
                <Button type="submit" className="w-full h-11">Sign in</Button>
              </form>

              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/register">
                  <span className="font-medium text-primary hover:underline cursor-pointer">Sign up free</span>
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right — feature showcase */}
      <div className="hidden lg:flex flex-1 relative bg-muted/20 items-center justify-center overflow-hidden p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

        <div className="relative z-10 w-full max-w-lg space-y-8">
          {/* Mini app mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl border border-border bg-card shadow-2xl overflow-hidden"
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="flex-1 text-xs text-muted-foreground text-center">ai-image-studio.replit.app</div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
              <div className="text-sm font-semibold text-muted-foreground">Processing Complete</div>

              {/* Before / After bar */}
              <div className="relative h-28 rounded-lg bg-gradient-to-r from-muted/80 to-muted/40 border border-border overflow-hidden flex items-center justify-center">
                <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-muted/60 flex items-center justify-center">
                  <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">Before</span>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-primary/5 flex items-center justify-center">
                  <span className="text-[10px] text-primary font-medium uppercase tracking-wide">After ✓</span>
                </div>
                {/* Divider */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary z-10" />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs z-20 shadow-lg">⇔</div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { label: "Original", value: "3.2 MB" },
                  { label: "Output",   value: "845 KB" },
                  { label: "Saved",    value: "74%", highlight: true },
                ].map((s) => (
                  <div key={s.label} className="rounded-md bg-muted/40 px-2 py-2">
                    <div className={`text-sm font-bold ${s.highlight ? "text-primary" : ""}`}>{s.value}</div>
                    <div className="text-[10px] text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Feature bullets */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            {features.map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <f.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
