import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud, Sliders, Zap, Download, RefreshCw, Layers,
  Lock, Unlock, FileArchive, CheckCircle2, Sparkles, ChevronLeftRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const SIZE_PRESETS = [
  { label: "10KB",  bytes: 10 * 1024 },
  { label: "50KB",  bytes: 50 * 1024 },
  { label: "100KB", bytes: 100 * 1024 },
  { label: "500KB", bytes: 500 * 1024 },
  { label: "1MB",   bytes: 1024 * 1024 },
  { label: "5MB",   bytes: 5 * 1024 * 1024 },
  { label: "10MB",  bytes: 10 * 1024 * 1024 },
  { label: "100MB", bytes: 100 * 1024 * 1024 },
];

const RESOLUTION_PRESETS: Record<string, { w: number; h: number }> = {
  "1080p":    { w: 1920, h: 1080 },
  "1440p":    { w: 2560, h: 1440 },
  "4k":       { w: 3840, h: 2160 },
  "8k":       { w: 7680, h: 4320 },
  "ig-post":  { w: 1080, h: 1080 },
  "ig-story": { w: 1080, h: 1920 },
  "yt-thumb": { w: 1280, h: 720 },
  "custom":   { w: 1920, h: 1080 },
};

const STAGE_LABELS: Record<number, string> = {
  0:  "Starting...",
  10: "Uploading...",
  25: "Analyzing image...",
  50: "Applying AI enhancement...",
  75: "Compressing output...",
  100: "Finalizing...",
};

function getStageLabel(p: number) {
  if (p >= 100) return "Finalizing...";
  if (p >= 75) return "Compressing output...";
  if (p >= 50) return "Applying AI enhancement...";
  if (p >= 25) return "Analyzing image...";
  if (p >= 10) return "Uploading...";
  return "Starting...";
}

export default function Studio() {
  // Upload state
  const [uploaded, setUploaded]     = useState(false);
  const [imageUrl, setImageUrl]     = useState<string | null>(null);
  const [imageName, setImageName]   = useState("image.jpg");
  const [imageSize, setImageSize]   = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Controls state
  const [aspectLock, setAspectLock]   = useState(true);
  const [resPreset, setResPreset]     = useState("1080p");
  const [width, setWidth]             = useState(1920);
  const [height, setHeight]           = useState(1080);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [compression, setCompression] = useState(85);
  const [format, setFormat]           = useState("webp");
  const [sharpen, setSharpen]         = useState(true);
  const [denoise, setDenoise]         = useState(false);
  const [faceRecovery, setFaceRecovery] = useState(false);
  const [textEnhance, setTextEnhance] = useState(false);
  const [bgCleanup, setBgCleanup]     = useState(false);
  const [upscale, setUpscale]         = useState("none");

  // Processing state
  const [processing, setProcessing]   = useState(false);
  const [progress, setProgress]       = useState(0);
  const [completed, setCompleted]     = useState(false);
  const [compareSlider, setCompareSlider] = useState(50);

  // ── helpers ─────────────────────────────────────────────────────────────
  const loadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setImageName(file.name);
    setImageSize(file.size);
    setUploaded(true);
    setCompleted(false);
    setProcessing(false);
    setProgress(0);
    setCompareSlider(50);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) loadFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  };

  const handleBrowse = () => fileInputRef.current?.click();

  const handleReset = () => {
    setUploaded(false);
    setCompleted(false);
    setProcessing(false);
    setProgress(0);
    setImageUrl(null);
    setCompareSlider(50);
    setSelectedSize(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleResPreset = (val: string) => {
    setResPreset(val);
    if (val !== "custom") {
      const p = RESOLUTION_PRESETS[val];
      setWidth(p.w);
      setHeight(p.h);
    }
  };

  const handleWidthChange = (val: number) => {
    setWidth(val);
    setResPreset("custom");
    if (aspectLock && width > 0) {
      setHeight(Math.round((val * height) / width));
    }
  };

  const handleHeightChange = (val: number) => {
    setHeight(val);
    setResPreset("custom");
    if (aspectLock && height > 0) {
      setWidth(Math.round((val * width) / height));
    }
  };

  const handleGenerate = () => {
    setProcessing(true);
    setProgress(0);
    setCompleted(false);

    const stages = [
      { p: 10,  ms: 400 },
      { p: 25,  ms: 1100 },
      { p: 50,  ms: 2400 },
      { p: 75,  ms: 3600 },
      { p: 100, ms: 4500 },
    ];

    stages.forEach(({ p, ms }) => {
      setTimeout(() => {
        setProgress(p);
        if (p === 100) {
          setTimeout(() => {
            setProcessing(false);
            setCompleted(true);
          }, 500);
        }
      }, ms);
    });
  };

  const formatBytes = (b: number) => {
    if (b >= 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
    if (b >= 1024) return `${(b / 1024).toFixed(0)} KB`;
    return `${b} B`;
  };

  // Mock output size: apply compression factor to original
  const outputSize = imageSize > 0
    ? Math.round(imageSize * (1 - compression / 140))
    : null;
  const savings = outputSize && imageSize > 0
    ? Math.round(((imageSize - outputSize) / imageSize) * 100)
    : 0;

  return (
    <div className="flex h-full overflow-hidden bg-gray-50">
      {/* ── Left Panel ── */}
      <div className="w-[300px] flex-shrink-0 border-r border-gray-200 bg-white flex flex-col shadow-sm">
        <div className="h-13 flex items-center px-4 py-3 border-b border-gray-200">
          <Sliders className="h-4 w-4 text-violet-600 mr-2" />
          <h2 className="font-semibold text-gray-800">Parameters</h2>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">

            {/* Resolution */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Resolution</Label>
                <button
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-600 transition-colors"
                  onClick={() => setAspectLock(!aspectLock)}
                  data-testid="button-aspect-lock"
                >
                  {aspectLock ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                  <span>{aspectLock ? "Locked" : "Free"}</span>
                </button>
              </div>

              <Select value={resPreset} onValueChange={handleResPreset}>
                <SelectTrigger className="h-9 text-sm" data-testid="select-resolution-preset">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custom">Custom</SelectItem>
                  <SelectItem value="1080p">1080p HD — 1920×1080</SelectItem>
                  <SelectItem value="1440p">1440p QHD — 2560×1440</SelectItem>
                  <SelectItem value="4k">4K UHD — 3840×2160</SelectItem>
                  <SelectItem value="8k">8K — 7680×4320</SelectItem>
                  <SelectItem value="ig-post">Instagram Post — 1080×1080</SelectItem>
                  <SelectItem value="ig-story">Instagram Story — 1080×1920</SelectItem>
                  <SelectItem value="yt-thumb">YouTube Thumbnail — 1280×720</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-2 items-center">
                <div className="flex-1 space-y-1">
                  <Label className="text-xs text-gray-400">Width (px)</Label>
                  <Input
                    type="number"
                    value={width}
                    onChange={(e) => handleWidthChange(Number(e.target.value))}
                    className="h-9 text-sm"
                    data-testid="input-width"
                  />
                </div>
                <span className="text-gray-400 mt-5">×</span>
                <div className="flex-1 space-y-1">
                  <Label className="text-xs text-gray-400">Height (px)</Label>
                  <Input
                    type="number"
                    value={height}
                    onChange={(e) => handleHeightChange(Number(e.target.value))}
                    className="h-9 text-sm"
                    data-testid="input-height"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Target File Size */}
            <div className="space-y-3">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Target File Size</Label>
              <div className="grid grid-cols-4 gap-1.5">
                {SIZE_PRESETS.map(({ label }) => (
                  <button
                    key={label}
                    onClick={() => setSelectedSize(selectedSize === label ? null : label)}
                    data-testid={`button-size-${label}`}
                    className={`h-9 rounded-md text-xs font-medium border transition-all ${
                      selectedSize === label
                        ? "bg-violet-600 text-white border-violet-600 shadow-sm"
                        : "bg-white text-gray-600 border-gray-200 hover:border-violet-400 hover:text-violet-600"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {selectedSize && (
                <p className="text-xs text-violet-600 font-medium">
                  Target: {selectedSize} — compression adjusted automatically
                </p>
              )}

              <div className="space-y-2 pt-1">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Compression Quality</span>
                  <span className="font-semibold text-gray-700">{compression}%</span>
                </div>
                <Slider
                  value={[compression]}
                  onValueChange={([v]) => setCompression(v)}
                  min={1}
                  max={100}
                  step={1}
                  data-testid="slider-compression"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Smaller file</span>
                  <span>Higher quality</span>
                </div>
              </div>
            </div>

            <Separator />

            {/* Output Format */}
            <div className="space-y-3">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Output Format</Label>
              <div className="grid grid-cols-2 gap-1.5">
                {(["jpg", "png", "webp", "avif"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    data-testid={`button-format-${fmt}`}
                    className={`h-9 rounded-md text-sm font-semibold border uppercase transition-all ${
                      format === fmt
                        ? "bg-violet-600 text-white border-violet-600"
                        : "bg-white text-gray-600 border-gray-200 hover:border-violet-400 hover:text-violet-600"
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400">
                {format === "webp" && "Recommended — best size/quality ratio"}
                {format === "avif" && "Best compression — limited browser support"}
                {format === "png" && "Lossless — largest file size"}
                {format === "jpg" && "Universal — good for photos"}
              </p>
            </div>

            <Separator />

            {/* AI Enhancements */}
            <div className="space-y-3 pb-4">
              <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-violet-600" /> AI Enhancements
              </Label>

              <div className="space-y-3">
                {[
                  { id: "sharpen", label: "Smart Sharpening", value: sharpen, set: setSharpen },
                  { id: "denoise", label: "Artifact Removal", value: denoise, set: setDenoise },
                  { id: "face",    label: "Face Recovery",    value: faceRecovery, set: setFaceRecovery },
                  { id: "text",    label: "Text Enhancement", value: textEnhance,  set: setTextEnhance },
                  { id: "bg",      label: "Background Cleanup", value: bgCleanup, set: setBgCleanup },
                ].map(({ id, label, value, set }) => (
                  <div key={id} className="flex items-center justify-between">
                    <Label htmlFor={id} className="text-sm text-gray-700 cursor-pointer">{label}</Label>
                    <Switch
                      id={id}
                      checked={value}
                      onCheckedChange={set}
                      data-testid={`switch-${id}`}
                    />
                  </div>
                ))}

                <div className="pt-1 space-y-2">
                  <Label className="text-xs text-gray-400">AI Upscaling</Label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(["None", "2x", "4x", "8x"] as const).map((u) => {
                      const val = u === "None" ? "none" : u.toLowerCase();
                      return (
                        <button
                          key={u}
                          onClick={() => setUpscale(val)}
                          data-testid={`button-upscale-${val}`}
                          className={`h-8 rounded-md text-xs font-semibold border transition-all ${
                            upscale === val
                              ? "bg-violet-600 text-white border-violet-600"
                              : "bg-white text-gray-600 border-gray-200 hover:border-violet-400 hover:text-violet-600"
                          }`}
                        >
                          {u}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>

      {/* ── Center Panel ── */}
      <div className="flex-1 flex flex-col bg-gray-50">
        <div className="h-13 flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white shadow-sm">
          <h2 className="font-semibold text-gray-800">Workspace</h2>
          <div className="flex items-center gap-2">
            {uploaded && !completed && !processing && (
              <p className="text-xs text-gray-400 mr-2">{imageName} · {formatBytes(imageSize)}</p>
            )}
            <Button variant="outline" size="sm" className="h-8 text-gray-600" onClick={handleReset} data-testid="button-reset">
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Reset
            </Button>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-y-auto">
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/gif"
            className="hidden"
            onChange={handleFileChange}
            data-testid="input-file"
          />

          {!uploaded ? (
            /* ── Drop Zone ── */
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`w-full max-w-xl border-2 border-dashed rounded-2xl flex flex-col items-center justify-center py-16 px-8 cursor-pointer transition-all ${
                dragActive
                  ? "border-violet-500 bg-violet-50"
                  : "border-gray-300 bg-white hover:border-violet-400 hover:bg-violet-50/30"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={handleBrowse}
            >
              <div className="h-16 w-16 rounded-2xl bg-violet-100 flex items-center justify-center mb-5 text-violet-600">
                <UploadCloud className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Drag & Drop your image</h3>
              <p className="text-gray-500 text-sm text-center mb-6">
                Supports JPG, PNG, WEBP, AVIF, GIF — up to 100 MB<br />
                or click anywhere to browse
              </p>
              <Button
                size="lg"
                className="bg-violet-600 hover:bg-violet-700 text-white px-8"
                onClick={(e) => { e.stopPropagation(); handleBrowse(); }}
                data-testid="button-browse"
              >
                Browse Files
              </Button>
            </motion.div>
          ) : (
            <div className="w-full max-w-3xl flex flex-col items-center gap-6">
              {/* Image preview + before/after */}
              <div className="w-full relative rounded-xl overflow-hidden border border-gray-200 shadow-md bg-white" style={{ aspectRatio: "16/9" }}>
                {/* "Before" — original image always shown as base */}
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt="Original"
                    className="absolute inset-0 w-full h-full object-contain"
                    style={{ filter: "none" }}
                  />
                )}

                {/* "After" — enhanced version clipped to left of slider */}
                {completed && imageUrl && (
                  <>
                    <div
                      className="absolute inset-0 overflow-hidden pointer-events-none"
                      style={{ clipPath: `inset(0 ${100 - compareSlider}% 0 0)` }}
                    >
                      <img
                        src={imageUrl}
                        alt="Optimized"
                        className="absolute inset-0 w-full h-full object-contain"
                        style={{ filter: `contrast(1.05) saturate(1.12) brightness(1.02)` }}
                      />
                      {/* Tinted overlay to visually differentiate the "after" side */}
                      <div className="absolute inset-0 bg-violet-900/5 pointer-events-none" />
                    </div>

                    {/* Divider line */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)] z-20 pointer-events-none"
                      style={{ left: `${compareSlider}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-violet-500 shadow-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
                        </svg>
                      </div>
                    </div>

                    {/* Drag range input */}
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={compareSlider}
                      onChange={(e) => setCompareSlider(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                      data-testid="slider-compare"
                    />

                    {/* Labels */}
                    <div className="absolute top-3 left-3 z-10 bg-violet-600 text-white text-xs px-2.5 py-1 rounded-full font-semibold shadow">Optimized</div>
                    <div className="absolute top-3 right-3 z-10 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full font-semibold backdrop-blur-sm">Original</div>
                  </>
                )}

                {/* Processing overlay */}
                <AnimatePresence>
                  {processing && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-white/85 backdrop-blur-sm flex flex-col items-center justify-center z-40"
                    >
                      <div className="w-72 space-y-5 text-center">
                        <motion.div
                          className="h-14 w-14 rounded-full border-[3px] border-violet-200 border-t-violet-600 mx-auto"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
                        />
                        <div>
                          <p className="font-semibold text-gray-800 mb-1">{getStageLabel(progress)}</p>
                          <div className="flex justify-between text-xs text-gray-400 mb-2">
                            <span>Processing</span>
                            <span className="font-bold text-violet-600">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Slider hint */}
              {completed && (
                <p className="text-xs text-gray-400 -mt-2">
                  Drag the slider on the image to compare before / after
                </p>
              )}

              {/* Generate button */}
              {!completed && !processing && (
                <Button
                  size="lg"
                  className="h-12 px-10 bg-violet-600 hover:bg-violet-700 text-white text-base shadow-md shadow-violet-200 w-full max-w-xs"
                  onClick={handleGenerate}
                  data-testid="button-generate"
                >
                  <Sparkles className="mr-2 h-5 w-5" /> Generate
                </Button>
              )}

              {/* Process Again after complete */}
              {completed && (
                <Button
                  variant="outline"
                  onClick={() => { setCompleted(false); setProgress(0); }}
                  className="text-sm text-gray-600"
                  data-testid="button-process-again"
                >
                  <RefreshCw className="h-3.5 w-3.5 mr-2" /> Process Again
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Right Panel ── */}
      <div className="w-[280px] flex-shrink-0 border-l border-gray-200 bg-white flex flex-col shadow-sm">
        <div className="h-13 flex items-center px-4 py-3 border-b border-gray-200">
          <Layers className="h-4 w-4 text-violet-600 mr-2" />
          <h2 className="font-semibold text-gray-800">Results</h2>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-5">
            {!completed ? (
              /* Skeleton placeholder */
              <div className="space-y-4">
                <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 flex flex-col items-center justify-center py-10 text-center px-4">
                  <Layers className="h-8 w-8 text-gray-300 mb-3" />
                  <p className="text-sm font-medium text-gray-400">
                    {processing ? "Processing your image..." : "Upload an image and click Generate"}
                  </p>
                  {processing && (
                    <div className="mt-4 w-full">
                      <Progress value={progress} className="h-1.5" />
                      <p className="text-xs text-violet-600 font-semibold mt-2">{progress}%</p>
                    </div>
                  )}
                </div>
                <div className="space-y-2.5">
                  {[70, 55, 45, 60].map((w, i) => (
                    <div key={i} className={`h-3.5 rounded-full bg-gray-100 animate-pulse`} style={{ width: `${w}%` }} />
                  ))}
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                {/* Success badge */}
                <div className="flex flex-col items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <CheckCircle2 className="h-7 w-7 text-green-500" />
                  <div className="text-center">
                    <p className="font-semibold text-green-700 text-sm">Processing Complete</p>
                    {imageSize > 0 && outputSize && (
                      <p className="text-xs text-green-600 mt-0.5">
                        Saved {formatBytes(imageSize - outputSize)} ({savings}% smaller)
                      </p>
                    )}
                  </div>
                </div>

                {/* Metadata grid */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">File Details</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-1">Original</p>
                      <p className="text-sm font-bold text-red-500 line-through">{formatBytes(imageSize || 5.4 * 1024 * 1024)}</p>
                    </div>
                    <div className="bg-violet-50 border border-violet-200 rounded-lg p-3">
                      <p className="text-xs text-violet-500 mb-1">Optimized</p>
                      <p className="text-sm font-bold text-violet-600">{formatBytes(outputSize ?? 1.2 * 1024 * 1024)}</p>
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-1">Resolution</p>
                      <p className="text-sm font-semibold text-gray-700">{width}×{height}</p>
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                      <p className="text-xs text-gray-400 mb-1">Format</p>
                      <p className="text-sm font-bold text-gray-700 uppercase">{format}</p>
                    </div>
                  </div>
                </div>

                {/* Active AI enhancements */}
                {(sharpen || denoise || faceRecovery || textEnhance || bgCleanup || upscale !== "none") && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">AI Applied</p>
                    <div className="flex flex-wrap gap-1.5">
                      {sharpen      && <Badge variant="secondary" className="text-xs bg-violet-100 text-violet-700">Sharpen</Badge>}
                      {denoise      && <Badge variant="secondary" className="text-xs bg-violet-100 text-violet-700">Denoise</Badge>}
                      {faceRecovery && <Badge variant="secondary" className="text-xs bg-violet-100 text-violet-700">Face Recovery</Badge>}
                      {textEnhance  && <Badge variant="secondary" className="text-xs bg-violet-100 text-violet-700">Text Enhance</Badge>}
                      {bgCleanup    && <Badge variant="secondary" className="text-xs bg-violet-100 text-violet-700">BG Cleanup</Badge>}
                      {upscale !== "none" && <Badge className="text-xs bg-violet-600 text-white">{upscale.toUpperCase()} Upscale</Badge>}
                    </div>
                  </div>
                )}

                {/* Quality score */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">AI Quality Score</span>
                    <span className="font-bold text-violet-600">96/100</span>
                  </div>
                  <Progress value={96} className="h-2" />
                </div>

                <Separator />

                {/* Download actions */}
                <div className="space-y-2">
                  <Button className="w-full h-10 bg-violet-600 hover:bg-violet-700 text-white" data-testid="button-download">
                    <Download className="mr-2 h-4 w-4" /> Download Image
                  </Button>
                  <Button variant="outline" className="w-full h-10 text-gray-600" data-testid="button-download-zip">
                    <FileArchive className="mr-2 h-4 w-4" /> Download as ZIP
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
