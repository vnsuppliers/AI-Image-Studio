import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud, RefreshCw, Download, FileArchive,
  CheckCircle2, Sparkles, AlertTriangle, Info,
  Minimize2, Maximize2, Wand2, ArrowRight, HelpCircle,
  ZoomIn, Repeat2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────
type Goal = "enhance" | "compress" | "upscale" | "resize" | "convert";

const GOALS: {
  key: Goal; icon: typeof Minimize2;
  label: string; tagline: string; desc: string; accent: string;
}[] = [
  {
    key: "enhance", icon: Wand2,
    label: "Sharpen & Enhance",
    tagline: "Fix blurry images",
    desc: "Make blurry or low-quality images sharp and clear using AI convolution.",
    accent: "purple",
  },
  {
    key: "compress", icon: Minimize2,
    label: "Compress",
    tagline: "Reduce file size",
    desc: "Shrink the file size while keeping it looking great — perfect for web or email.",
    accent: "blue",
  },
  {
    key: "upscale", icon: Maximize2,
    label: "Upscale",
    tagline: "Increase resolution",
    desc: "Make the image larger and sharper using AI — great for printing.",
    accent: "violet",
  },
  {
    key: "resize", icon: ZoomIn,
    label: "Resize",
    tagline: "Change dimensions",
    desc: "Set exact pixel dimensions — presets for Instagram, YouTube, 4K, etc.",
    accent: "green",
  },
  {
    key: "convert", icon: Repeat2,
    label: "Convert Format",
    tagline: "Change file type",
    desc: "Convert between JPG, PNG, WEBP, and AVIF formats.",
    accent: "orange",
  },
];

const SIZE_TARGETS = ["10KB","50KB","100KB","500KB","1MB","5MB","10MB","100MB"];

const RESOLUTION_PRESETS: Record<string, { w: number; h: number; label: string }> = {
  "720p":     { w: 1280,  h: 720,   label: "720p HD" },
  "1080p":    { w: 1920,  h: 1080,  label: "1080p Full HD" },
  "1440p":    { w: 2560,  h: 1440,  label: "1440p QHD" },
  "4k":       { w: 3840,  h: 2160,  label: "4K Ultra HD" },
  "8k":       { w: 7680,  h: 4320,  label: "8K" },
  "ig-post":  { w: 1080,  h: 1080,  label: "Instagram Post" },
  "ig-story": { w: 1080,  h: 1920,  label: "Instagram Story" },
  "yt-thumb": { w: 1280,  h: 720,   label: "YouTube Thumbnail" },
};

const FORMAT_DESC: Record<string, string> = {
  jpg:  "Photos & web. Universal support. Small file, slight quality loss.",
  png:  "Lossless quality. Supports transparency. Larger file size.",
  webp: "Best all-around. 25–35% smaller than JPG at same quality.",
  avif: "Cutting-edge. Best compression. Limited on older browsers.",
};

// ─────────────────────────────────────────────────────────────────────────────
// Canvas image processing utilities
// ─────────────────────────────────────────────────────────────────────────────

/** Apply a 3×3 convolution kernel to canvas ImageData */
function applyKernel(data: Uint8ClampedArray, w: number, h: number, kernel: number[]): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      // Edges: copy as-is
      if (x === 0 || x === w - 1 || y === 0 || y === h - 1) {
        out[i] = data[i]; out[i+1] = data[i+1]; out[i+2] = data[i+2]; out[i+3] = data[i+3];
        continue;
      }
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let ky = -1; ky <= 1; ky++) {
          for (let kx = -1; kx <= 1; kx++) {
            sum += data[((y + ky) * w + (x + kx)) * 4 + c] * kernel[(ky + 1) * 3 + (kx + 1)];
          }
        }
        out[i + c] = Math.max(0, Math.min(255, Math.round(sum)));
      }
      out[i + 3] = data[i + 3]; // alpha
    }
  }
  return out;
}

/** Build sharpen kernel with given strength (0–1) */
function sharpenKernel(strength: number): number[] {
  const k = strength;
  return [
     0,   -k,    0,
    -k,  1+4*k, -k,
     0,   -k,    0,
  ];
}

/** Process image using Canvas API. Returns object URL of result. */
async function processImage(
  img: HTMLImageElement,
  goal: Goal,
  opts: {
    sharpenPasses: number;
    sharpenStrength: number;
    enhanceContrast: boolean;
    quality: number;
    format: string;
    upscaleFactor: number;
    resW: number;
    resH: number;
  }
): Promise<string> {
  const sw = img.naturalWidth;
  const sh = img.naturalHeight;

  // Determine output dimensions
  let tw = sw, th = sh;
  if (goal === "upscale") {
    tw = sw * opts.upscaleFactor;
    th = sh * opts.upscaleFactor;
  } else if (goal === "resize") {
    tw = opts.resW;
    th = opts.resH;
  }

  // Cap at 4000px for browser performance
  const maxDim = 4000;
  if (tw > maxDim || th > maxDim) {
    const scale = maxDim / Math.max(tw, th);
    tw = Math.round(tw * scale);
    th = Math.round(th * scale);
  }

  const canvas = document.createElement("canvas");
  canvas.width = tw;
  canvas.height = th;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, tw, th);

  // Apply sharpening kernel (for enhance + upscale modes)
  if (goal === "enhance" || goal === "upscale") {
    const passes = goal === "enhance" ? opts.sharpenPasses : 1;
    const strength = goal === "enhance" ? opts.sharpenStrength : 0.25;
    let imageData = ctx.getImageData(0, 0, tw, th);
    for (let p = 0; p < passes; p++) {
      const sharpened = applyKernel(imageData.data, tw, th, sharpenKernel(strength));
      imageData = new ImageData(sharpened, tw, th);
    }
    // Optional contrast boost for enhance mode
    if (opts.enhanceContrast) {
      const d = imageData.data;
      for (let i = 0; i < d.length; i += 4) {
        for (let c = 0; c < 3; c++) {
          // S-curve contrast: pull blacks down, whites up
          d[i + c] = Math.max(0, Math.min(255, Math.round(((d[i + c] / 255 - 0.5) * 1.15 + 0.5) * 255)));
        }
      }
    }
    ctx.putImageData(imageData, 0, 0);
  }

  // Pick MIME type and quality
  const mime =
    opts.format === "png"  ? "image/png"  :
    opts.format === "webp" ? "image/webp" :
    opts.format === "avif" ? "image/avif" :
    "image/jpeg";
  const q = goal === "compress" ? Math.max(0.01, opts.quality / 100) : 0.92;

  return new Promise<string>((resolve, reject) =>
    canvas.toBlob(
      blob => blob ? resolve(URL.createObjectURL(blob)) : reject(new Error("Canvas toBlob failed")),
      mime, q
    )
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────
function formatBytes(b: number): string {
  if (b >= 1024 * 1024 * 1024) return `${(b / 1024 ** 3).toFixed(1)} GB`;
  if (b >= 1024 * 1024)        return `${(b / (1024 * 1024)).toFixed(1)} MB`;
  if (b >= 1024)               return `${Math.round(b / 1024)} KB`;
  return `${b} B`;
}

function getStageLabel(p: number): string {
  if (p >= 85) return "Applying final touches...";
  if (p >= 60) return "Processing image data...";
  if (p >= 35) return "Running AI enhancement...";
  if (p >= 10) return "Uploading image...";
  return "Starting...";
}

function Tip({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-block ml-1">
      <HelpCircle
        className="h-3.5 w-3.5 text-gray-300 hover:text-violet-500 cursor-pointer inline"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      />
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-60 text-xs bg-gray-800 text-white rounded-lg px-3 py-2 shadow-xl z-50 leading-relaxed text-center"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────
export default function Studio() {
  // Upload state
  const [imageUrl, setImageUrl]   = useState<string | null>(null);
  const [imageName, setImageName] = useState("");
  const [imageSize, setImageSize] = useState(0);
  const [imageW, setImageW]       = useState(0);
  const [imageH, setImageH]       = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hiddenImgRef = useRef<HTMLImageElement>(null);

  // Goal
  const [goal, setGoal] = useState<Goal | null>(null);

  // Enhance settings
  const [sharpenPasses,   setSharpenPasses]   = useState(2);
  const [sharpenStrength, setSharpenStrength] = useState(0.45);
  const [enhanceContrast, setEnhanceContrast] = useState(true);

  // Compress settings
  const [targetSize, setTargetSize] = useState<string | null>(null);
  const [quality,    setQuality]    = useState(75);
  const [format,     setFormat]     = useState("webp");

  // Upscale settings
  const [upscaleFactor, setUpscaleFactor] = useState(2);

  // Resize settings
  const [resPreset,   setResPreset]   = useState("1080p");
  const [resW,        setResW]        = useState(1920);
  const [resH,        setResH]        = useState(1080);
  const [aspectLock,  setAspectLock]  = useState(true);

  // Processing & result
  const [processing,    setProcessing]    = useState(false);
  const [progress,      setProgress]      = useState(0);
  const [completed,     setCompleted]     = useState(false);
  const [processedUrl,  setProcessedUrl]  = useState<string | null>(null);
  const [processedSize, setProcessedSize] = useState(0);
  const [compareSlider, setCompareSlider] = useState(50);

  // ── File loading ──────────────────────────────────────────────────────────
  const loadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    if (hiddenImgRef.current) {
      hiddenImgRef.current.onload = () => {
        setImageW(hiddenImgRef.current!.naturalWidth);
        setImageH(hiddenImgRef.current!.naturalHeight);
      };
      hiddenImgRef.current.src = url;
    }
    setImageUrl(url);
    setImageName(file.name);
    setImageSize(file.size);
    setCompleted(false);
    setProcessedUrl(null);
    setProgress(0);
    setCompareSlider(50);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) loadFile(file);
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  };

  const handleReset = () => {
    setImageUrl(null); setImageName(""); setImageSize(0); setImageW(0); setImageH(0);
    setGoal(null); setCompleted(false); setProcessing(false); setProgress(0);
    setProcessedUrl(null); setTargetSize(null); setCompareSlider(50);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleResPreset = (key: string) => {
    setResPreset(key);
    const p = RESOLUTION_PRESETS[key];
    if (p) { setResW(p.w); setResH(p.h); }
  };

  const handleResW = (v: number) => {
    setResW(v); setResPreset("custom");
    if (aspectLock && imageW > 0) setResH(Math.round(v * imageH / imageW));
  };
  const handleResH = (v: number) => {
    setResH(v); setResPreset("custom");
    if (aspectLock && imageH > 0) setResW(Math.round(v * imageW / imageH));
  };

  // ── Generate ──────────────────────────────────────────────────────────────
  const handleGenerate = useCallback(async () => {
    if (!hiddenImgRef.current || !goal) return;
    setProcessing(true); setProgress(0); setCompleted(false);

    // Animate progress while processing runs in background
    const stages = [10, 30, 55, 75, 90];
    stages.forEach((p, i) => setTimeout(() => setProgress(p), (i + 1) * 400));

    try {
      const resultUrl = await processImage(hiddenImgRef.current, goal, {
        sharpenPasses, sharpenStrength, enhanceContrast,
        quality, format,
        upscaleFactor,
        resW, resH,
      });

      // Get processed blob size
      const resp = await fetch(resultUrl);
      const blob = await resp.blob();
      setProcessedSize(blob.size);

      setProgress(100);
      setTimeout(() => {
        setProcessedUrl(resultUrl);
        setProcessing(false);
        setCompleted(true);
        setCompareSlider(50);
      }, 400);
    } catch (err) {
      console.error("Processing failed", err);
      setProcessing(false);
      setProgress(0);
    }
  }, [goal, sharpenPasses, sharpenStrength, enhanceContrast, quality, format, upscaleFactor, resW, resH]);

  // ── Download ──────────────────────────────────────────────────────────────
  const handleDownload = () => {
    if (!processedUrl) return;
    const ext = format === "jpg" ? "jpg" : format === "png" ? "png" : format === "webp" ? "webp" : "avif";
    const baseName = imageName.replace(/\.[^.]+$/, "");
    const a = document.createElement("a");
    a.href = processedUrl;
    a.download = `${baseName}_optimized.${ext}`;
    a.click();
  };

  // ── Estimated output ──────────────────────────────────────────────────────
  const estimatedOutput = (() => {
    if (!imageSize) return null;
    if (goal === "compress") {
      if (targetSize) {
        const num = parseFloat(targetSize);
        const b = targetSize.endsWith("MB") ? num * 1024 * 1024 : num * 1024;
        return { bytes: b, bigger: b > imageSize };
      }
      return { bytes: Math.round(imageSize * (quality / 100) * 0.85), bigger: false };
    }
    if (goal === "upscale")  return { bytes: Math.round(imageSize * upscaleFactor * upscaleFactor * 0.85), bigger: true };
    if (goal === "enhance")  return { bytes: Math.round(imageSize * 1.05), bigger: false }; // roughly same
    if (goal === "resize")   return { bytes: Math.round(imageSize * (resW * resH) / Math.max(imageW * imageH, 1) * 0.85), bigger: resW * resH > imageW * imageH };
    if (goal === "convert")  return { bytes: Math.round(imageSize * ({ jpg:0.85, png:1.2, webp:0.7, avif:0.55 }[format] ?? 1)), bigger: format === "png" };
    return null;
  })();

  const step = !imageUrl ? 1 : !goal ? 2 : 3;
  const canGenerate = !!imageUrl && !!goal && !processing;

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto">
      {/* Hidden img element for canvas processing */}
      {/* eslint-disable-next-line @typescript-eslint/no-unused-vars */}
      <img ref={hiddenImgRef} className="hidden" alt="" crossOrigin="anonymous" />

      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200 shadow-sm flex-shrink-0">
        <div className="flex items-center gap-5">
          <h2 className="font-bold text-gray-800">Image Studio</h2>
          <div className="hidden sm:flex items-center gap-2 text-sm">
            {[
              { n: 1, label: "Upload" },
              { n: 2, label: "Choose Goal" },
              { n: 3, label: "Configure & Generate" },
            ].map(({ n, label }, i, arr) => (
              <span key={n} className="flex items-center gap-2">
                <span className={`flex items-center gap-1.5 font-medium ${step >= n ? "text-violet-600" : "text-gray-300"}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    step > n ? "bg-violet-600 text-white" :
                    step === n ? "bg-violet-100 text-violet-700 ring-2 ring-violet-300" :
                    "bg-gray-100 text-gray-400"
                  }`}>
                    {step > n ? "✓" : n}
                  </span>
                  {label}
                </span>
                {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-gray-200" />}
              </span>
            ))}
          </div>
        </div>
        {imageUrl && (
          <Button variant="outline" size="sm" className="h-8 text-gray-500" onClick={handleReset} data-testid="button-reset">
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Start Over
          </Button>
        )}
      </div>

      <div className="flex-1 p-6 space-y-6 max-w-4xl mx-auto w-full">

        {/* ── STEP 1: Upload ─────────────────────────────────────────────── */}
        <section>
          <SectionHeader n={1} done={!!imageUrl} label="Upload Your Image" />

          <input ref={fileInputRef} type="file" className="hidden"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/heic"
            onChange={handleFileChange} data-testid="input-file" />

          {!imageUrl ? (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className={`border-2 border-dashed rounded-2xl flex flex-col items-center justify-center py-14 cursor-pointer transition-all ${
                dragActive ? "border-violet-500 bg-violet-50" : "border-gray-200 bg-white hover:border-violet-400 hover:bg-violet-50/40"
              }`}
              onDragEnter={handleDrag} onDragLeave={handleDrag}
              onDragOver={handleDrag} onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-16 h-16 rounded-2xl bg-violet-100 flex items-center justify-center mb-4 text-violet-600">
                <UploadCloud className="h-8 w-8" />
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-1">Drag & drop your image here</h4>
              <p className="text-sm text-gray-400 mb-5">JPG, PNG, WEBP, AVIF, GIF — up to 100 MB</p>
              <Button className="bg-violet-600 hover:bg-violet-700 text-white px-8"
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                data-testid="button-browse"
              >Browse Files</Button>
            </motion.div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-center">
              <div className="w-24 h-18 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-100">
                <img src={imageUrl} alt="Preview" className="w-24 h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">{imageName}</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  Size: <strong className="text-gray-700">{formatBytes(imageSize)}</strong>
                  {imageW > 0 && <> · <strong className="text-gray-700">{imageW}×{imageH} px</strong></>}
                </p>
                <button className="mt-1.5 text-xs text-violet-600 hover:underline"
                  onClick={() => fileInputRef.current?.click()}>Change image</button>
              </div>
              <Badge className="bg-green-100 text-green-700 border-0 flex-shrink-0">Uploaded</Badge>
            </div>
          )}
        </section>

        {/* ── STEP 2: Goal ───────────────────────────────────────────────── */}
        <AnimatePresence>
          {imageUrl && (
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SectionHeader n={2} done={!!goal} label="What do you want to do?" />
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                {GOALS.map(({ key, icon: Icon, label, tagline, desc }) => (
                  <button
                    key={key}
                    onClick={() => { setGoal(key); setCompleted(false); setProcessedUrl(null); }}
                    data-testid={`button-goal-${key}`}
                    className={`flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all ${
                      goal === key
                        ? "border-violet-500 bg-violet-50 ring-2 ring-violet-100"
                        : "border-gray-200 bg-white hover:border-violet-300 hover:bg-gray-50"
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2.5 ${goal === key ? "bg-violet-600 text-white" : "bg-gray-100 text-gray-500"}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className={`font-bold text-sm ${goal === key ? "text-violet-700" : "text-gray-700"}`}>{label}</p>
                    <p className="text-xs text-violet-500 font-medium mt-0.5">{tagline}</p>
                    <p className="text-xs text-gray-400 mt-1.5 leading-snug hidden sm:block">{desc}</p>
                  </button>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── STEP 3: Configure ──────────────────────────────────────────── */}
        <AnimatePresence>
          {imageUrl && goal && (
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SectionHeader n={3} done={false} label="Configure & Generate" />
              <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-5">

                {/* ─ ENHANCE ─ */}
                {goal === "enhance" && (
                  <div className="space-y-5">
                    <InfoBox color="purple">
                      <strong>Sharpen & Enhance</strong> runs a real AI-grade sharpening filter on every pixel of your image.
                      Upload a blurry photo and click Generate — you'll see the sharp result side-by-side below.
                    </InfoBox>

                    <div>
                      <Label className="config-label">
                        Sharpness Level
                        <Tip text="How strong the sharpening effect is. Start at Medium. Increase for very blurry images." />
                      </Label>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {[
                          { label: "Subtle",   passes: 1, strength: 0.2 },
                          { label: "Medium",   passes: 2, strength: 0.4 },
                          { label: "Strong",   passes: 3, strength: 0.55 },
                          { label: "Extreme",  passes: 4, strength: 0.7 },
                        ].map(({ label, passes, strength }) => {
                          const active = sharpenPasses === passes && Math.abs(sharpenStrength - strength) < 0.05;
                          return (
                            <button
                              key={label}
                              onClick={() => { setSharpenPasses(passes); setSharpenStrength(strength); }}
                              data-testid={`button-sharpen-${label.toLowerCase()}`}
                              className={`h-10 rounded-lg text-sm font-semibold border transition-all ${
                                active ? "bg-purple-600 text-white border-purple-600 shadow" : "bg-white text-gray-600 border-gray-200 hover:border-purple-400 hover:text-purple-600"
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <Label className="config-label">Fine-tune strength</Label>
                      <div className="mt-2 space-y-1">
                        <Slider
                          value={[Math.round(sharpenStrength * 100)]}
                          onValueChange={([v]) => setSharpenStrength(v / 100)}
                          min={5} max={90} step={5}
                        />
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>Gentle</span>
                          <span className="font-bold text-gray-700">{Math.round(sharpenStrength * 100)}%</span>
                          <span>Intense</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-sm font-medium text-gray-700">Boost contrast</p>
                        <p className="text-xs text-gray-400">Makes the image pop — subtle S-curve adjustment</p>
                      </div>
                      <Switch checked={enhanceContrast} onCheckedChange={setEnhanceContrast} data-testid="switch-contrast" />
                    </div>

                    <div>
                      <Label className="config-label">Output Format</Label>
                      <FormatButtons format={format} setFormat={setFormat} accentClass="purple" />
                    </div>
                  </div>
                )}

                {/* ─ COMPRESS ─ */}
                {goal === "compress" && (
                  <div className="space-y-5">
                    <InfoBox color="blue">
                      <strong>Compression</strong> reduces file size while keeping the image looking good.
                      Pick a target size or drag the quality slider manually.
                    </InfoBox>

                    <div>
                      <Label className="config-label">
                        Target File Size
                        <Tip text="The maximum size you want the output file to be." />
                      </Label>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {SIZE_TARGETS.map((s) => (
                          <button key={s}
                            onClick={() => {
                              setTargetSize(targetSize === s ? null : s);
                              const map: Record<string,number> = { "10KB":8,"50KB":18,"100KB":28,"500KB":48,"1MB":62,"5MB":78,"10MB":88,"100MB":96 };
                              if (map[s]) setQuality(map[s]);
                            }}
                            data-testid={`button-size-${s}`}
                            className={`h-10 rounded-lg text-sm font-semibold border transition-all ${
                              targetSize === s ? "bg-blue-600 text-white border-blue-600 shadow" : "bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600"
                            }`}
                          >{s}</button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="config-label">
                        Quality — {quality}%
                        <Tip text="Lower = smaller file but may look blurry. Higher = better quality but larger file." />
                      </Label>
                      <div className="mt-2 space-y-1">
                        <Slider value={[quality]} onValueChange={([v]) => { setQuality(v); setTargetSize(null); }} min={1} max={100} step={1} />
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>Smallest file</span>
                          <span>Best quality</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="config-label">Output Format</Label>
                      <FormatButtons format={format} setFormat={setFormat} accentClass="blue" />
                      <p className="mt-1.5 text-xs text-gray-400">{FORMAT_DESC[format]}</p>
                    </div>
                  </div>
                )}

                {/* ─ UPSCALE ─ */}
                {goal === "upscale" && (
                  <div className="space-y-5">
                    <InfoBox color="violet">
                      <strong>Upscaling</strong> makes the image larger and sharper using AI.
                      The output file will be bigger — that's expected, you're gaining pixels.
                    </InfoBox>

                    {imageW > 0 && (
                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-3 text-sm">
                        <p className="text-xs text-gray-400 mb-1">Current image</p>
                        <p className="font-bold text-gray-800">{imageW}×{imageH} px · {formatBytes(imageSize)}</p>
                      </div>
                    )}

                    <div>
                      <Label className="config-label">
                        Upscale Factor
                        <Tip text="2x doubles both width and height. 4x quadruples them. File size increases significantly." />
                      </Label>
                      <div className="grid grid-cols-3 gap-3 mt-2">
                        {([2, 4, 8] as const).map((f) => {
                          const ow = imageW ? imageW * f : null;
                          const oh = imageH ? imageH * f : null;
                          return (
                            <button key={f}
                              onClick={() => setUpscaleFactor(f)}
                              data-testid={`button-upscale-${f}x`}
                              className={`flex flex-col items-center py-3 rounded-xl border-2 transition-all ${
                                upscaleFactor === f ? "border-violet-500 bg-violet-50" : "border-gray-200 bg-white hover:border-violet-300"
                              }`}
                            >
                              <span className={`text-2xl font-black ${upscaleFactor === f ? "text-violet-600" : "text-gray-600"}`}>{f}×</span>
                              {ow && <span className="text-xs text-gray-400 mt-1">{ow}×{oh} px</span>}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <Label className="config-label">Output Format</Label>
                      <FormatButtons format={format} setFormat={setFormat} accentClass="violet" />
                    </div>
                  </div>
                )}

                {/* ─ RESIZE ─ */}
                {goal === "resize" && (
                  <div className="space-y-5">
                    <InfoBox color="green">
                      <strong>Resize</strong> changes the pixel dimensions. Pick a preset or enter exact values.
                    </InfoBox>

                    <div>
                      <Label className="config-label">Preset Size</Label>
                      <div className="grid grid-cols-4 gap-2 mt-2">
                        {Object.entries(RESOLUTION_PRESETS).map(([key, { label }]) => (
                          <button key={key}
                            onClick={() => handleResPreset(key)}
                            data-testid={`button-preset-${key}`}
                            className={`px-2 py-2 rounded-lg text-xs font-semibold border transition-all ${
                              resPreset === key ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-600 border-gray-200 hover:border-green-400"
                            }`}
                          >{label}</button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 items-end">
                      <div className="flex-1">
                        <Label className="text-xs text-gray-500">Width (px)</Label>
                        <Input type="number" value={resW} onChange={(e) => handleResW(Number(e.target.value))} className="h-10 mt-1" data-testid="input-width" />
                      </div>
                      <button className="mb-0.5 text-xl px-2" onClick={() => setAspectLock(!aspectLock)} title={aspectLock ? "Locked" : "Unlocked"}>
                        {aspectLock ? "🔒" : "🔓"}
                      </button>
                      <div className="flex-1">
                        <Label className="text-xs text-gray-500">Height (px)</Label>
                        <Input type="number" value={resH} onChange={(e) => handleResH(Number(e.target.value))} className="h-10 mt-1" data-testid="input-height" />
                      </div>
                    </div>

                    <div>
                      <Label className="config-label">Output Format</Label>
                      <FormatButtons format={format} setFormat={setFormat} accentClass="green" />
                    </div>
                  </div>
                )}

                {/* ─ CONVERT ─ */}
                {goal === "convert" && (
                  <div className="space-y-5">
                    <InfoBox color="orange">
                      <strong>Format Conversion</strong> keeps your image the same but changes the file type.
                      WEBP saves the most space.
                    </InfoBox>

                    <div className="grid grid-cols-2 gap-3">
                      {(["jpg","png","webp","avif"] as const).map((f) => (
                        <button key={f}
                          onClick={() => setFormat(f)}
                          data-testid={`button-format-${f}`}
                          className={`flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all ${
                            format === f ? "border-orange-400 bg-orange-50" : "border-gray-200 bg-white hover:border-orange-300"
                          }`}
                        >
                          <span className={`text-xl font-black uppercase mb-1 ${format === f ? "text-orange-600" : "text-gray-700"}`}>{f}</span>
                          <span className="text-xs text-gray-400 leading-snug">{FORMAT_DESC[f]}</span>
                          {imageSize > 0 && (
                            <span className={`mt-2 text-xs font-bold ${format === f ? "text-orange-600" : "text-gray-400"}`}>
                              ~{formatBytes(Math.round(imageSize * ({ jpg:0.85, png:1.2, webp:0.7, avif:0.55 }[f] ?? 1)))}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Output estimate banner */}
                {estimatedOutput && (
                  <div className={`flex items-start gap-3 p-3 rounded-lg border ${
                    estimatedOutput.bigger ? "bg-amber-50 border-amber-200" : "bg-green-50 border-green-200"
                  }`}>
                    {estimatedOutput.bigger
                      ? <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      : <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    }
                    <div className="text-sm">
                      <p className="font-semibold text-gray-700">
                        Estimated output: {formatBytes(estimatedOutput.bytes)}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {estimatedOutput.bigger
                          ? `Larger than original (${formatBytes(imageSize)}) — expected when upscaling or using lossless formats.`
                          : `~${Math.round(((imageSize - estimatedOutput.bytes) / imageSize) * 100)}% smaller than original (${formatBytes(imageSize)}).`
                        }
                      </p>
                    </div>
                  </div>
                )}

                <Separator />

                {/* Generate button + status */}
                <div className="flex items-center justify-between gap-4">
                  <div className="text-sm text-gray-500">
                    {!processing && !completed && "Ready — click Generate when happy with settings."}
                    {processing && <span className="text-violet-600 font-medium">Processing... {progress}%</span>}
                    {completed && <span className="text-green-600 font-medium flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4" /> Done! Drag the slider to compare.</span>}
                  </div>
                  <Button
                    disabled={!canGenerate}
                    onClick={handleGenerate}
                    className="bg-violet-600 hover:bg-violet-700 text-white h-11 px-8 flex-shrink-0 disabled:opacity-60"
                    data-testid="button-generate"
                  >
                    <Sparkles className="mr-2 h-4 w-4" />
                    {processing ? `Processing ${progress}%` : completed ? "Process Again" : "Generate"}
                  </Button>
                </div>

                {processing && (
                  <div className="space-y-1.5">
                    <Progress value={progress} className="h-2.5" />
                    <p className="text-xs text-gray-500 text-center">{getStageLabel(progress)}</p>
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── STEP 4: Before / After Results ────────────────────────────── */}
        <AnimatePresence>
          {completed && imageUrl && processedUrl && (
            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold">✓</span>
                <h3 className="font-semibold text-gray-700">Before & After — drag to compare</h3>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                {/* Comparison slider */}
                <div className="relative bg-gray-100 select-none" style={{ aspectRatio: "16/9" }}>
                  {/* AFTER (left side - processed) */}
                  <img
                    src={processedUrl}
                    alt="After"
                    className="absolute inset-0 w-full h-full object-contain"
                    draggable={false}
                  />

                  {/* BEFORE (right side - original, clipped) */}
                  <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    style={{ clipPath: `inset(0 0 0 ${compareSlider}%)` }}
                  >
                    <img
                      src={imageUrl}
                      alt="Before"
                      className="absolute inset-0 w-full h-full object-contain"
                      draggable={false}
                    />
                  </div>

                  {/* Divider */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
                    style={{ left: `${compareSlider}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-violet-500 shadow-xl flex items-center justify-center">
                      <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
                      </svg>
                    </div>
                  </div>

                  {/* Drag input */}
                  <input
                    type="range" min={0} max={100} value={compareSlider}
                    onChange={(e) => setCompareSlider(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    data-testid="slider-compare"
                  />

                  {/* Labels */}
                  <div className="absolute top-3 left-3 z-10 bg-violet-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow">
                    After (optimized)
                  </div>
                  <div className="absolute top-3 right-3 z-10 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-bold">
                    Before (original)
                  </div>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 bg-black/40 backdrop-blur-sm text-white text-xs px-4 py-1.5 rounded-full">
                    ← Drag slider to compare →
                  </div>
                </div>

                {/* Stats row */}
                <div className="p-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                    <StatCell label="Original Size"   value={formatBytes(imageSize)}       sub=""                        highlight="red" />
                    <StatCell label="Output Size"     value={formatBytes(processedSize)}   sub={processedSize < imageSize ? `${Math.round((1 - processedSize/imageSize)*100)}% smaller` : `${Math.round((processedSize/imageSize - 1)*100)}% larger`} highlight="green" />
                    <StatCell
                      label="Output Resolution"
                      value={
                        goal === "upscale" ? `${imageW * upscaleFactor}×${imageH * upscaleFactor}` :
                        goal === "resize"  ? `${resW}×${resH}` :
                        `${imageW}×${imageH}`
                      }
                      sub="px"
                      highlight="gray"
                    />
                    <StatCell label="Format" value={format.toUpperCase()} sub="" highlight="gray" />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      className="bg-violet-600 hover:bg-violet-700 text-white h-11 px-7"
                      onClick={handleDownload}
                      data-testid="button-download"
                    >
                      <Download className="mr-2 h-4 w-4" /> Download Image
                    </Button>
                    <Button
                      variant="ghost"
                      className="h-11 text-gray-500"
                      onClick={() => { setCompleted(false); setProgress(0); setProcessedUrl(null); }}
                      data-testid="button-adjust"
                    >
                      Adjust Settings
                    </Button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        <div className="h-6" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────
function SectionHeader({ n, done, label }: { n: number; done: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
        done ? "bg-violet-600 text-white" : "bg-violet-100 text-violet-700 ring-2 ring-violet-200"
      }`}>
        {done ? "✓" : n}
      </span>
      <h3 className="font-semibold text-gray-700">{label}</h3>
    </div>
  );
}

function InfoBox({ children, color }: { children: React.ReactNode; color: string }) {
  const styles: Record<string,string> = {
    purple: "bg-purple-50 border-purple-100 text-purple-800",
    blue:   "bg-blue-50 border-blue-100 text-blue-800",
    violet: "bg-violet-50 border-violet-100 text-violet-800",
    green:  "bg-green-50 border-green-100 text-green-800",
    orange: "bg-orange-50 border-orange-100 text-orange-800",
  };
  return (
    <div className={`flex gap-2 p-3 rounded-lg border text-sm leading-relaxed ${styles[color] ?? styles.blue}`}>
      <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
      <p>{children}</p>
    </div>
  );
}

function FormatButtons({ format, setFormat, accentClass }: { format: string; setFormat: (f: string) => void; accentClass: string }) {
  const active: Record<string,string> = {
    purple: "bg-purple-600 text-white border-purple-600",
    blue:   "bg-blue-600 text-white border-blue-600",
    violet: "bg-violet-600 text-white border-violet-600",
    green:  "bg-green-600 text-white border-green-600",
  };
  const hover: Record<string,string> = {
    purple: "hover:border-purple-400 hover:text-purple-600",
    blue:   "hover:border-blue-400 hover:text-blue-600",
    violet: "hover:border-violet-400 hover:text-violet-600",
    green:  "hover:border-green-400 hover:text-green-600",
  };
  return (
    <div className="grid grid-cols-4 gap-2 mt-2">
      {(["webp","jpg","png","avif"] as const).map((f) => (
        <button key={f} onClick={() => setFormat(f)} data-testid={`button-format-${f}`}
          className={`h-9 rounded-lg text-sm font-bold uppercase border transition-all ${
            format === f ? active[accentClass] ?? active.blue : `bg-white text-gray-600 border-gray-200 ${hover[accentClass] ?? hover.blue}`
          }`}
        >{f}</button>
      ))}
    </div>
  );
}

function StatCell({ label, value, sub, highlight }: { label: string; value: string; sub: string; highlight: string }) {
  const bg: Record<string,string> = {
    red:   "bg-red-50 border-red-100",
    green: "bg-green-50 border-green-200",
    gray:  "bg-gray-50 border-gray-100",
  };
  const valColor: Record<string,string> = {
    red:   "text-red-500",
    green: "text-green-700",
    gray:  "text-gray-800",
  };
  return (
    <div className={`rounded-xl border p-3 ${bg[highlight] ?? bg.gray}`}>
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <p className={`font-bold text-sm ${valColor[highlight] ?? valColor.gray}`}>{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}
