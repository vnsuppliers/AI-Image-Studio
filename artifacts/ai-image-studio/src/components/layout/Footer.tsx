import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <span className="text-lg font-bold tracking-tight block mb-4">AI Image Studio</span>
            <p className="text-sm text-muted-foreground max-w-xs mb-6">
              Precision image optimization powered by state-of-the-art AI. Resize, compress, convert, and enhance in one place.
            </p>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} AI Image Studio. All rights reserved.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#features"><span className="hover:text-primary cursor-pointer transition-colors">Features</span></Link></li>
              <li><Link href="#pricing"><span className="hover:text-primary cursor-pointer transition-colors">Pricing</span></Link></li>
              <li><span className="hover:text-primary cursor-pointer transition-colors">API</span></li>
              <li><span className="hover:text-primary cursor-pointer transition-colors">Documentation</span></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-primary cursor-pointer transition-colors">About</span></li>
              <li><span className="hover:text-primary cursor-pointer transition-colors">Blog</span></li>
              <li><span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span></li>
              <li><span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}