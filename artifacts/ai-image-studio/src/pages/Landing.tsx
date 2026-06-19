import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ImageIcon, ChevronRight, Zap, Shrink, FileUp, Sparkles, Sliders, HardDrive, Infinity, Cpu } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background pointer-events-none" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
              <motion.div 
                className="flex-1 text-center lg:text-left"
                initial="initial"
                animate="animate"
                variants={staggerContainer}
              >
                <motion.div variants={fadeIn} className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
                  <Sparkles className="mr-2 h-4 w-4" />
                  <span>AI Image Studio v2.0 is here</span>
                </motion.div>
                
                <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                  Precision <span className="text-primary">Image</span><br />
                  Optimization.
                </motion.h1>
                
                <motion.p variants={fadeIn} className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                  Resize. Compress. Convert. Enhance. Everything your images need in one place, powered by state-of-the-art AI.
                </motion.p>
                
                <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link href="/dashboard">
                    <Button size="lg" className="h-12 px-8 text-base">
                      Start Optimizing <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/pricing">
                    <Button variant="outline" size="lg" className="h-12 px-8 text-base bg-transparent">
                      View Pricing
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                className="flex-1 w-full max-w-lg lg:max-w-none"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="relative rounded-xl border border-border bg-card/50 backdrop-blur-sm p-2 shadow-2xl shadow-primary/10 overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/50 via-primary to-primary/50" />
                  <div className="rounded-lg bg-background border border-border p-4 h-[400px] flex flex-col">
                    <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <div className="text-xs font-mono text-muted-foreground">studio.ai</div>
                    </div>
                    
                    <div className="flex-1 grid grid-cols-3 gap-4">
                      <div className="col-span-1 border border-border rounded bg-muted/20 p-3 space-y-4">
                        <div className="h-6 w-24 bg-muted rounded animate-pulse" />
                        <div className="space-y-2">
                          <div className="h-4 w-full bg-muted rounded animate-pulse" />
                          <div className="h-8 w-full bg-primary/20 rounded animate-pulse" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-4 w-full bg-muted rounded animate-pulse" />
                          <div className="h-8 w-full bg-muted/50 rounded animate-pulse" />
                        </div>
                      </div>
                      <div className="col-span-2 border border-dashed border-border rounded flex items-center justify-center bg-gradient-to-br from-primary/5 to-purple-500/5 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-primary/20 to-purple-500/20" />
                        <motion.div 
                          className="w-32 h-32 rounded-lg bg-background border border-border shadow-lg flex items-center justify-center z-10"
                          animate={{ y: [0, -10, 0] }}
                          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        >
                          <ImageIcon className="h-12 w-12 text-primary/50" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Surgical Precision. Unlimited Power.</h2>
              <p className="text-muted-foreground text-lg">Everything you need to perfectly prepare your assets for any medium.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Sliders, title: "Exact File Size Control", desc: "Dial in exactly the file size you need, from 10KB to 100MB. We handle the compression math." },
                { icon: Shrink, title: "Custom Resolution", desc: "Scale with AI precision. Upscale to 8K or downsample to thumbnails without losing sharpness." },
                { icon: FileUp, title: "Format Conversion", desc: "Seamlessly convert between JPG, PNG, WEBP, and modern AVIF with optimized encoders." },
                { icon: Sparkles, title: "AI Enhancement", desc: "State-of-the-art models for denoising, sharpening, and intelligent upscaling." },
                { icon: HardDrive, title: "Batch Processing", desc: "Drop 100 images in the pipeline and let the cloud handle the heavy lifting while you work." },
                { icon: Zap, title: "Social Presets", desc: "One-click optimizations for Instagram, YouTube, TikTok, LinkedIn, and more." },
              ].map((feature, i) => (
                <Card key={i} className="bg-card border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Workflow Redefined</h2>
              <p className="text-muted-foreground text-lg">Four steps from raw asset to production-ready file.</p>
            </div>

            <div className="max-w-4xl mx-auto relative">
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />
              
              {[
                { step: "01", title: "Upload Assets", desc: "Drag and drop any image format up to 100MB." },
                { step: "02", title: "Configure Parameters", desc: "Set target resolution, format, and size constraints." },
                { step: "03", title: "Apply AI", desc: "Choose enhancement models for sharpening or upscaling." },
                { step: "04", title: "Generate & Download", desc: "Get your optimized files instantly, ready for production." }
              ].map((item, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-8 mb-12 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="flex-1 w-full text-center md:text-right">
                    {i % 2 === 0 ? (
                      <div>
                        <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.desc}</p>
                      </div>
                    ) : (
                      <div className="hidden md:block">
                        <div className="h-40 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground font-mono text-sm">
                          UI Visualization
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="relative z-10 flex-none h-16 w-16 rounded-full bg-background border-2 border-primary flex items-center justify-center text-xl font-bold text-primary shadow-lg shadow-primary/20">
                    {item.step}
                  </div>
                  
                  <div className="flex-1 w-full text-center md:text-left">
                    {i % 2 !== 0 ? (
                      <div>
                        <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.desc}</p>
                      </div>
                    ) : (
                      <div className="hidden md:block">
                        <div className="h-40 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground font-mono text-sm">
                          UI Visualization
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground text-lg">Start for free. Upgrade when you need more power.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-2">Hobby</h3>
                  <div className="text-4xl font-bold mb-6">$0<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                  <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> 50 images per month</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Basic compression</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Up to 4K resolution</li>
                  </ul>
                  <Button variant="outline" className="w-full">Get Started</Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-primary relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-primary" />
                <CardContent className="p-8">
                  <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary mb-4">Most Popular</div>
                  <h3 className="text-xl font-bold mb-2">Pro</h3>
                  <div className="text-4xl font-bold mb-6">$29<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                  <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Unlimited processing</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Advanced AI enhancement</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Up to 8K resolution</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Batch processing</li>
                  </ul>
                  <Button className="w-full">Subscribe Now</Button>
                </CardContent>
              </Card>

              <Card className="bg-card">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                  <div className="text-4xl font-bold mb-6">Custom</div>
                  <ul className="space-y-3 mb-8 text-sm text-muted-foreground">
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Custom limits</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Dedicated API access</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Custom models</li>
                    <li className="flex items-center"><ChevronRight className="h-4 w-4 text-primary mr-2" /> Priority support</li>
                  </ul>
                  <Button variant="outline" className="w-full">Contact Sales</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "What file formats are supported?", a: "We currently support JPG, PNG, WEBP, and AVIF for both input and output. We are actively working on adding HEIC support." },
                { q: "How does the AI enhancement work?", a: "We use proprietary machine learning models to analyze the image structure, intelligently sharpen edges, remove compression artifacts (denoise), and hallucinate detail when upscaling." },
                { q: "Is there a limit on file size?", a: "Free tier supports up to 10MB per image. Pro tier supports up to 100MB per image." },
                { q: "Do you keep my images?", a: "No. Images are stored securely during processing and deleted immediately after you download them, or after 24 hours in your history." },
                { q: "Can I use this via API?", a: "Yes, API access is available on our Enterprise plans. Contact sales for documentation and keys." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left font-medium">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}