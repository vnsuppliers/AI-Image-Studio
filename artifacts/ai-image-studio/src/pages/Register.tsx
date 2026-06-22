import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Command, Check } from "lucide-react";
import { motion } from "framer-motion";

const proofs = [
  "5M+ images processed every month",
  "70% average file size reduction",
  "100% browser-native — nothing uploaded",
  "Free tier available, no credit card needed",
];

const goals = ["Sharpen", "Compress", "Upscale", "Resize", "Convert"];

export default function Register() {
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
            <h2 className="text-2xl font-bold tracking-tight mb-2">Create an account</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Start optimizing your images with AI — free forever.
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
                  <span className="bg-background px-2 text-muted-foreground">Or register with email</span>
                </div>
              </div>

              <form
                className="space-y-4"
                onSubmit={(e) => { e.preventDefault(); window.location.href = "/dashboard"; }}
              >
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" type="text" autoComplete="name" placeholder="John Doe" className="h-11" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input id="email" type="email" autoComplete="email" placeholder="name@example.com" className="h-11" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" autoComplete="new-password" placeholder="Min. 8 characters" className="h-11" minLength={8} required />
                </div>
                <Button type="submit" className="w-full h-11">Create Free Account</Button>
                <p className="text-xs text-muted-foreground text-center">
                  By creating an account you agree to our{" "}
                  <span className="text-primary cursor-pointer hover:underline">Terms</span> and{" "}
                  <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>.
                </p>
              </form>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login">
                  <span className="font-medium text-primary hover:underline cursor-pointer">Sign in</span>
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right — social proof */}
      <div className="hidden lg:flex flex-1 relative bg-muted/20 items-center justify-center overflow-hidden p-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

        <div className="relative z-10 w-full max-w-md space-y-10">
          {/* Goal pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">What you can do</p>
            <div className="flex flex-wrap gap-2">
              {goals.map((g) => (
                <span
                  key={g}
                  className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-sm font-medium text-primary"
                >
                  {g}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-xl border border-border bg-card p-6 shadow-xl"
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "5M+",  label: "Images processed" },
                { value: "70%",  label: "Avg size reduction" },
                { value: "8×",   label: "Max upscale" },
                { value: "Free", label: "To get started" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold text-primary">{s.value}</div>
                  <div className="text-sm text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Proof list */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="space-y-3"
          >
            {proofs.map((p, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                {p}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </div>
  );
}
