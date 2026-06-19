import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Command } from "lucide-react";
import { motion } from "framer-motion";

export default function ForgotPassword() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-8"
        >
          <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
            <Command className="h-8 w-8" />
          </div>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-center text-3xl font-bold tracking-tight text-foreground"
        >
          Reset your password
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-2 text-center text-sm text-muted-foreground"
        >
          Enter your email and we'll send you a link to reset your password.
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10"
      >
        <div className="bg-card py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-border">
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.location.href = '/login'; }}>
            <div>
              <Label htmlFor="email">Email address</Label>
              <div className="mt-1">
                <Input id="email" type="email" required className="h-11" placeholder="name@example.com" />
              </div>
            </div>

            <div>
              <Button type="submit" className="w-full h-11">
                Send reset link
              </Button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <Link href="/login">
              <span className="text-sm font-medium text-primary hover:underline cursor-pointer">
                Back to sign in
              </span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}