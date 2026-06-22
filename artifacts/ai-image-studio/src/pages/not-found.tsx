import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Command, ArrowLeft, Home } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8 max-w-md"
      >
        {/* Logo */}
        <div className="flex justify-center">
          <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
            <Command className="h-7 w-7" />
          </div>
        </div>

        {/* 404 */}
        <div>
          <div className="text-8xl font-black text-primary/20 leading-none select-none mb-4">404</div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Page not found</h1>
          <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
            The page you're looking for doesn't exist or may have moved.
            Double-check the URL or head back to the dashboard.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button variant="outline" className="gap-2 w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="gap-2 w-full sm:w-auto">
              <Home className="h-4 w-4" /> Go to Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
