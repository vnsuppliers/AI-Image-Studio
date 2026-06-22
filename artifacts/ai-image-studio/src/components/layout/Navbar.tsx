import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Command } from "lucide-react";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center mx-auto px-4 md:px-6">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer mr-6">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <Command className="h-5 w-5" />
            </div>
            <span className="font-bold tracking-tight">AI Image Studio</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <button
            onClick={() => scrollTo("features")}
            className="hover:text-foreground transition-colors cursor-pointer bg-transparent border-none p-0 font-medium text-sm text-muted-foreground"
          >
            Features
          </button>
          <button
            onClick={() => scrollTo("how-it-works")}
            className="hover:text-foreground transition-colors cursor-pointer bg-transparent border-none p-0 font-medium text-sm text-muted-foreground"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollTo("pricing")}
            className="hover:text-foreground transition-colors cursor-pointer bg-transparent border-none p-0 font-medium text-sm text-muted-foreground"
          >
            Pricing
          </button>
          <button
            onClick={() => scrollTo("faq")}
            className="hover:text-foreground transition-colors cursor-pointer bg-transparent border-none p-0 font-medium text-sm text-muted-foreground"
          >
            FAQ
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:inline-flex">Log in</Button>
          </Link>
          <Link href="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
