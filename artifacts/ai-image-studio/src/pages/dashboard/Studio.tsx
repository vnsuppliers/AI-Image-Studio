import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Sliders, Zap, Download, RefreshCw, Layers, Lock, Unlock, FileArchive, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export default function Studio() {
  const [aspectLock, setAspectLock] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [compareSlider, setCompareSlider] = useState(50);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setUploaded(true);
    setCompleted(false);
    setProcessing(false);
    setProgress(0);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  };

  const handleBrowse = () => {
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    setUploaded(false);
    setCompleted(false);
    setProcessing(false);
    setProgress(0);
    setImageUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleGenerate = () => {
    setProcessing(true);
    setProgress(0);
    setCompleted(false);

    // Simulate multi-stage processing
    const stages = [
      { p: 10, time: 500 },
      { p: 25, time: 1200 },
      { p: 50, time: 2500 },
      { p: 75, time: 3800 },
      { p: 100, time: 4500 }
    ];

    stages.forEach(({ p, time }) => {
      setTimeout(() => {
        setProgress(p);
        if (p === 100) {
          setTimeout(() => {
            setProcessing(false);
            setCompleted(true);
          }, 500);
        }
      }, time);
    });
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left Panel: Controls */}
      <div className="w-[320px] flex-shrink-0 border-r border-border bg-card/30 flex flex-col z-10 shadow-[4px_0_24px_-12px_rgba(0,0,0,0.5)]">
        <div className="h-14 flex items-center px-4 border-b border-border bg-card">
          <h2 className="font-semibold flex items-center gap-2">
            <Sliders className="h-4 w-4" /> Parameters
          </h2>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-8">
            {/* Resolution */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">Resolution</Label>
                <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground" onClick={() => setAspectLock(!aspectLock)}>
                  {aspectLock ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                </Button>
              </div>
              
              <Select defaultValue="custom">
                <SelectTrigger>
                  <SelectValue placeholder="Preset" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custom">Custom</SelectItem>
                  <SelectItem value="1080p">1080p HD (1920x1080)</SelectItem>
                  <SelectItem value="1440p">1440p QHD (2560x1440)</SelectItem>
                  <SelectItem value="4k">4K UHD (3840x2160)</SelectItem>
                  <SelectItem value="ig-post">Instagram Post (1080x1080)</SelectItem>
                  <SelectItem value="ig-story">Instagram Story (1080x1920)</SelectItem>
                </SelectContent>
              </Select>
              
              <div className="flex gap-2">
                <div className="space-y-1.5 flex-1">
                  <Label className="text-xs text-muted-foreground">Width (px)</Label>
                  <Input type="number" defaultValue={1920} className="h-9" />
                </div>
                <div className="flex items-end pb-2 px-1 text-muted-foreground">×</div>
                <div className="space-y-1.5 flex-1">
                  <Label className="text-xs text-muted-foreground">Height (px)</Label>
                  <Input type="number" defaultValue={1080} className="h-9" />
                </div>
              </div>
            </div>

            <Separator />

            {/* Target Size */}
            <div className="space-y-4">
              <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">Target File Size</Label>
              <div className="grid grid-cols-4 gap-2">
                {['100K', '500K', '1MB', '5MB'].map(size => (
                  <Button key={size} variant="outline" size="sm" className="h-8 text-xs">{size}</Button>
                ))}
              </div>
              
              <div className="space-y-3 pt-2">
                <div className="flex justify-between">
                  <Label className="text-xs text-muted-foreground">Compression Level</Label>
                  <span className="text-xs font-medium">85%</span>
                </div>
                <Slider defaultValue={[85]} max={100} step={1} />
              </div>
            </div>

            <Separator />

            {/* Format */}
            <div className="space-y-4">
              <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">Output Format</Label>
              <RadioGroup defaultValue="webp" className="grid grid-cols-2 gap-2">
                <div className="flex items-center space-x-2 border border-border rounded-md p-2 hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="jpg" id="r1" />
                  <Label htmlFor="r1" className="cursor-pointer">JPG</Label>
                </div>
                <div className="flex items-center space-x-2 border border-border rounded-md p-2 hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="png" id="r2" />
                  <Label htmlFor="r2" className="cursor-pointer">PNG</Label>
                </div>
                <div className="flex items-center space-x-2 border border-primary/50 bg-primary/5 rounded-md p-2 cursor-pointer">
                  <RadioGroupItem value="webp" id="r3" />
                  <Label htmlFor="r3" className="cursor-pointer">WEBP</Label>
                </div>
                <div className="flex items-center space-x-2 border border-border rounded-md p-2 hover:bg-muted/50 cursor-pointer">
                  <RadioGroupItem value="avif" id="r4" />
                  <Label htmlFor="r4" className="cursor-pointer">AVIF</Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            {/* AI Enhancement */}
            <div className="space-y-4 pb-4">
              <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wider flex items-center gap-2">
                <Zap className="h-3 w-3 text-primary" /> AI Enhancements
              </Label>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="sharpen" className="cursor-pointer">Smart Sharpening</Label>
                  <Switch id="sharpen" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="denoise" className="cursor-pointer">Artifact Removal (Denoise)</Label>
                  <Switch id="denoise" />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="face" className="cursor-pointer">Face Recovery</Label>
                  <Switch id="face" />
                </div>
                
                <div className="pt-2 space-y-3">
                  <Label className="text-xs text-muted-foreground">AI Upscaling Model</Label>
                  <Select defaultValue="none">
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Select upscale" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="2x">2x Upscale (Fast)</SelectItem>
                      <SelectItem value="4x">4x Upscale (High Quality)</SelectItem>
                      <SelectItem value="8x">8x Upscale (Extreme)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* Center Panel: Workspace */}
      <div className="flex-1 flex flex-col bg-muted/10 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-background via-muted/10 to-muted/20 pointer-events-none" />
        
        <div className="h-14 flex items-center justify-between px-6 border-b border-border bg-card/50 backdrop-blur z-10">
          <h2 className="font-semibold">Workspace</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8" onClick={handleReset} data-testid="button-reset">
              <RefreshCw className="h-3 w-3 mr-2" /> Reset
            </Button>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center p-8 z-10 relative overflow-y-auto">
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/heic"
            className="hidden"
            onChange={handleFileChange}
            data-testid="input-file"
          />

          {!uploaded ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`w-full max-w-2xl aspect-[4/3] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center bg-card/50 transition-colors cursor-pointer ${dragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-primary/5'}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={handleBrowse}
            >
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <UploadCloud className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Drag & Drop Image</h3>
              <p className="text-muted-foreground mb-8 text-center max-w-md">
                Supports JPG, PNG, WEBP, AVIF, HEIC up to 100MB.<br />
                Or click anywhere here to browse your files.
              </p>
              <Button size="lg" onClick={(e) => { e.stopPropagation(); handleBrowse(); }} data-testid="button-browse">Browse Files</Button>
            </motion.div>
          ) : (
            <div className="w-full max-w-4xl flex flex-col items-center gap-8">
              <div className="w-full relative aspect-[16/9] rounded-xl overflow-hidden border border-border shadow-2xl bg-card">
                {/* Real uploaded image or fallback gradient */}
                {imageUrl ? (
                  <img src={imageUrl} alt="Uploaded" className="absolute inset-0 w-full h-full object-contain" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" />
                )}
                
                {/* Simulated before/after effect when completed */}
                {completed && (
                  <>
                    <div 
                      className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 filter brightness-110 contrast-125 saturate-150" 
                      style={{ clipPath: `inset(0 ${100 - compareSlider}% 0 0)` }}
                    />
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                      style={{ left: `${compareSlider}%` }}
                    >
                      <div className="w-8 h-8 rounded-full bg-white shadow-lg border border-border flex items-center justify-center text-black font-bold text-xs tracking-tighter gap-0.5">
                        <span>‹</span><span>›</span>
                      </div>
                    </div>
                    {/* Invisible slider for control */}
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={compareSlider} 
                      onChange={(e) => setCompareSlider(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full font-medium z-10 border border-white/20">Optimized</div>
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full font-medium z-10 border border-white/20">Original</div>
                  </>
                )}
                
                {/* Overlay for processing state */}
                <AnimatePresence>
                  {processing && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center z-40"
                    >
                      <div className="w-64 space-y-6 text-center">
                        <div className="relative h-16 w-16 mx-auto">
                          <motion.div 
                            className="absolute inset-0 rounded-full border-t-2 border-primary"
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center text-primary">
                            <Zap className="h-6 w-6" />
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium">
                              {progress < 20 ? "Uploading..." : 
                               progress < 40 ? "Analyzing image..." :
                               progress < 70 ? "Applying AI enhancement..." :
                               progress < 90 ? "Compressing to WEBP..." : "Finalizing..."}
                            </span>
                            <span className="text-primary">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {!completed && !processing && (
                <Button size="lg" className="h-14 px-12 text-lg shadow-lg shadow-primary/20 w-full max-w-sm" onClick={handleGenerate}>
                  <Sparkles className="mr-2 h-5 w-5" /> Generate Optimized Image
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Panel: Results */}
      <div className="w-[300px] flex-shrink-0 border-l border-border bg-card/30 flex flex-col z-10 shadow-[-4px_0_24px_-12px_rgba(0,0,0,0.5)]">
        <div className="h-14 flex items-center px-4 border-b border-border bg-card">
          <h2 className="font-semibold flex items-center gap-2">
            <Layers className="h-4 w-4" /> Results
          </h2>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {!completed ? (
              <div className="space-y-4 opacity-50">
                <div className="h-32 rounded-xl bg-muted animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-1/2 bg-muted animate-pulse" />
                  <div className="h-4 w-3/4 bg-muted animate-pulse" />
                </div>
                <div className="space-y-2 pt-4">
                  <div className="h-10 w-full bg-muted animate-pulse rounded-md" />
                  <div className="h-10 w-full bg-muted animate-pulse rounded-md" />
                </div>
                <div className="text-center pt-8 text-sm text-muted-foreground font-medium">
                  Process an image to see results here
                </div>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-center p-6 bg-green-500/10 border border-green-500/20 rounded-xl text-green-500">
                  <CheckCircle2 className="h-8 w-8 mb-2" />
                  <div className="text-center absolute pt-10">
                    <p className="font-semibold">Processing Complete</p>
                    <p className="text-xs opacity-80">Saved 4.2 MB (78%)</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">File Metadata</h3>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="space-y-1 bg-card p-3 rounded-lg border border-border">
                      <p className="text-muted-foreground text-xs">Original Size</p>
                      <p className="font-semibold text-destructive line-through">5.4 MB</p>
                    </div>
                    <div className="space-y-1 bg-card p-3 rounded-lg border border-primary/50 relative overflow-hidden">
                      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
                      <p className="text-primary text-xs">Optimized Size</p>
                      <p className="font-semibold text-primary">1.2 MB</p>
                    </div>
                    
                    <div className="space-y-1 bg-card p-3 rounded-lg border border-border">
                      <p className="text-muted-foreground text-xs">Resolution</p>
                      <p className="font-medium">1920x1080</p>
                    </div>
                    <div className="space-y-1 bg-card p-3 rounded-lg border border-border">
                      <p className="text-muted-foreground text-xs">Format</p>
                      <p className="font-medium uppercase">webp</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-xs text-muted-foreground">AI Quality Score</Label>
                    <span className="text-xs font-bold text-primary">98/100</span>
                  </div>
                  <Progress value={98} className="h-1.5" />
                </div>

                <Separator />

                <div className="space-y-3">
                  <Button className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90">
                    <Download className="mr-2 h-4 w-4" /> Download Image
                  </Button>
                  <Button variant="outline" className="w-full h-11">
                    <FileArchive className="mr-2 h-4 w-4" /> Download ZIP Archive
                  </Button>
                  <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => setCompleted(false)}>
                    Adjust Settings
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}