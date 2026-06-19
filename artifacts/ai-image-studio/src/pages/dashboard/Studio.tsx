import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud, RefreshCw, Download, FileArchive,
  CheckCircle2, Sparkles, AlertTriangle, Info,
  Minimize2, Maximize2, Shuffle, ArrowRight, HelpCircle, X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// ── Types ───────────────────────────────────────────────────────────────────
type Goal = "compress" | "upscale" | "resize" | "convert";

const GOALS: { key: Goal; icon: typeof Minimize2; label: string; desc: string; color: string }[] = [
  { key: "compress", icon: Minimize2, label: "Compress",  desc: "Reduce file size — great for web, email & sharing", color: "blue"   },
  { key: "upscale",  icon: Maximize2, label: "Upscale",   desc: "Increase resolution with AI — makes the image larger", color: "violet" },
  { key: "resize",   icon: Shuffle,   label: "Resize",    desc: "Change dimensions to exact width & height",             color: "green"  },
  { key: "convert",  icon: Shuffle,   label: "Convert",   desc: "Change file format (JPG, PNG, WEBP, AVIF)",             color: "orange" },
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

const FORMAT_DESCRIPTIONS: Record<string, string> = {
  jpg:  "Best for photos. Universal support. Slight quality loss.",
  png:  "Lossless. Supports transparency. Larger file size.",
  webp: "Recommended. 25–35% smaller than JPG with same quality.",
  avif: "Best compression. Excellent quality. Limited browser support.",
};

function formatBytes(b: number): string {
  if (b >= 1024 * 1024 * 1024) return `${(b / (1024 ** 3)).toFixed(1)} GB`;
  if (b >= 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
  if (b >= 1024) return `${Math.round(b / 1024)} KB`;
  return `${b} B`;
}

function getStageLabel(p: number) {
  if (p >= 90) return "Finalizing...";
  if (p >= 70) return "Applying AI processing...";
  if (p >= 40) return "Analyzing image content...";
  if (p >= 10) return "Uploading image...";
  return "Starting...";
}

// ── Tip tooltip ─────────────────────────────────────────────────────────────
function Tip({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-block ml-1">
      <HelpCircle
        className="h-3.5 w-3.5 text-gray-400 cursor-pointer hover:text-violet-500 inline"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      />
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 text-xs bg-gray-800 text-white rounded-lg px-3 py-2 shadow-xl z-50 text-center leading-relaxed"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
export default function Studio() {
  // Upload
  const [imageUrl, setImageUrl]   = useState<string | null>(null);
  const [imageName, setImageName] = useState("");
  const [imageSize, setImageSize] = useState(0);
  const [imageW, setImageW]       = useState(0);
  const [imageH, setImageH]       = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Goal
  const [goal, setGoal] = useState<Goal | null>(null);

  // Compress settings
  const [targetSize, setTargetSize] = useState<string | null>(null);
  const [quality, setQuality]       = useState(85);

  // Upscale settings
  const [upscaleFactor, setUpscaleFactor] = useState("2x");
  const [aiSharpen, setAiSharpen]         = useState(true);
  const [aiDenoise, setAiDenoise]         = useState(false);
  const [aiFaceRecover, setAiFaceRecover] = useState(false);

  // Resize settings
  const [resPreset, setResPreset] = useState("1080p");
  const [resW, setResW]           = useState(1920);
  const [resH, setResH]           = useState(1080);
  const [aspectLock, setAspectLock] = useState(true);

  // Convert settings
  const [format, setFormat] = useState("webp");

  // Processing
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress]     = useState(0);
  const [completed, setCompleted]   = useState(false);
  const [compareSlider, setCompareSlider] = useState(50);

  // ── helpers ────────────────────────────────────────────────────────────────
  const loadFile = (file: File) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { setImageW(img.width); setImageH(img.height); };
    img.src = url;
    setImageUrl(url);
    setImageName(file.name);
    setImageSize(file.size);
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

  const handleReset = () => {
    setImageUrl(null); setImageName(""); setImageSize(0); setImageW(0); setImageH(0);
    setGoal(null); setCompleted(false); setProcessing(false); setProgress(0);
    setTargetSize(null); setCompareSlider(50);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleResPreset = (val: string) => {
    setResPreset(val);
    const p = RESOLUTION_PRESETS[val];
    if (p) { setResW(p.w); setResH(p.h); }
  };

  const handleResW = (val: number) => {
    setResW(val); setResPreset("custom");
    if (aspectLock && imageW > 0) setResH(Math.round(val * imageH / imageW));
  };

  const handleResH = (val: number) => {
    setResH(val); setResPreset("custom");
    if (aspectLock && imageH > 0) setResW(Math.round(val * imageW / imageH));
  };

  const handleGenerate = () => {
    setProcessing(true); setProgress(0); setCompleted(false);
    const stages = [{ p:10,ms:400 },{ p:30,ms:1000 },{ p:55,ms:2200 },{ p:80,ms:3400 },{ p:100,ms:4400 }];
    stages.forEach(({ p, ms }) => {
      setTimeout(() => {
        setProgress(p);
        if (p === 100) setTimeout(() => { setProcessing(false); setCompleted(true); }, 600);
      }, ms);
    });
  };

  // ── Output size estimate ───────────────────────────────────────────────────
  const estimatedOutput = (() => {
    if (!imageSize) return null;
    if (goal === "compress") {
      if (targetSize) {
        const kb = parseFloat(targetSize);
        const bytes = targetSize.endsWith("MB") ? kb * 1024 * 1024 : kb * 1024;
        return { bytes, bigger: bytes > imageSize };
      }
      return { bytes: Math.round(imageSize * (quality / 100) * 0.8), bigger: false };
    }
    if (goal === "upscale") {
      const f = parseInt(upscaleFactor);
      return { bytes: Math.round(imageSize * f * f * 0.9), bigger: true };
    }
    if (goal === "resize") {
      const ratio = (resW * resH) / Math.max(imageW * imageH, 1);
      return { bytes: Math.round(imageSize * ratio * 0.85), bigger: ratio > 1.2 };
    }
    if (goal === "convert") {
      const factor: Record<string,number> = { webp: 0.7, avif: 0.55, jpg: 0.85, png: 1.2 };
      return { bytes: Math.round(imageSize * (factor[format] ?? 1)), bigger: false };
    }
    return null;
  })();

  const canGenerate = !!imageUrl && !!goal;

  // ── Steps ─────────────────────────────────────────────────────────────────
  const step = !imageUrl ? 1 : !goal ? 2 : 3;

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200 shadow-sm flex-shrink-0">
        <div className="flex items-center gap-6">
          <h2 className="font-bold text-gray-800">Image Studio</h2>
          {/* Step progress */}
          <div className="hidden sm:flex items-center gap-2 text-sm">
            {[
              { n: 1, label: "Upload" },
              { n: 2, label: "Choose Goal" },
              { n: 3, label: "Configure & Generate" },
            ].map(({ n, label }, i, arr) => (
              <span key={n} className="flex items-center gap-2">
                <span className={`flex items-center gap-1.5 font-medium ${step >= n ? "text-violet-600" : "text-gray-300"}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step > n ? "bg-violet-600 text-white" : step === n ? "bg-violet-100 text-violet-600 ring-2 ring-violet-300" : "bg-gray-100 text-gray-400"}`}>
                    {step > n ? "✓" : n}
                  </span>
                  {label}
                </span>
                {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-gray-300" />}
              </span>
            ))}
          </div>
        </div>
        {imageUrl && (
          <Button variant="outline" size="sm" className="text-gray-500 h-8" onClick={handleReset} data-testid="button-reset">
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Start Over
          </Button>
        )}
      </div>

      <div className="flex-1 p-6 space-y-6 max-w-5xl mx-auto w-full">

        {/* ── STEP 1: Upload ── */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${imageUrl ? "bg-violet-600 text-white" : "bg-violet-100 text-violet-600"}`}>
              {imageUrl ? "✓" : "1"}
            </span>
            <h3 className="font-semibold text-gray-700">Upload Your Image</h3>
            {imageUrl && (
              <Badge variant="outline" className="ml-auto text-xs text-green-600 border-green-200 bg-green-50">
                {imageName} · {formatBytes(imageSize)} {imageW > 0 && `· ${imageW}×${imageH}px`}
              </Badge>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif,image/heic"
            className="hidden"
            onChange={handleFileChange}
            data-testid="input-file"
          />

          {!imageUrl ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`border-2 border-dashed rounded-2xl flex flex-col items-center justify-center py-14 cursor-pointer transition-all ${
                dragActive ? "border-violet-500 bg-violet-50" : "border-gray-200 bg-white hover:border-violet-400 hover:bg-violet-50/40"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-16 h-16 rounded-2xl bg-violet-100 flex items-center justify-center mb-4 text-violet-600">
                <UploadCloud className="h-8 w-8" />
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-1">Drag & drop your image here</h4>
              <p className="text-sm text-gray-400 mb-5">Supports JPG, PNG, WEBP, AVIF, GIF — up to 100 MB</p>
              <Button
                className="bg-violet-600 hover:bg-violet-700 text-white px-8"
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                data-testid="button-browse"
              >
                Browse Files
              </Button>
            </motion.div>
          ) : (
            /* Uploaded preview */
            <div className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-center">
              <div className="w-28 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">{imageName}</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  Size: <span className="font-medium text-gray-700">{formatBytes(imageSize)}</span>
                  {imageW > 0 && <> · Resolution: <span className="font-medium text-gray-700">{imageW}×{imageH}px</span></>}
                </p>
                <button
                  className="mt-2 text-xs text-violet-600 hover:underline"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change image
                </button>
              </div>
            </div>
          )}
        </section>

        {/* ── STEP 2: Choose Goal ── */}
        <AnimatePresence>
          {imageUrl && (
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${goal ? "bg-violet-600 text-white" : "bg-violet-100 text-violet-600 ring-2 ring-violet-200"}`}>
                  {goal ? "✓" : "2"}
                </span>
                <h3 className="font-semibold text-gray-700">What do you want to do?</h3>
                <Tip text="Each goal works differently. Compress makes the file smaller. Upscale makes it bigger and sharper with AI. Resize changes the dimensions. Convert changes the format." />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {GOALS.map(({ key, icon: Icon, label, desc, color }) => (
                  <button
                    key={key}
                    onClick={() => setGoal(key)}
                    data-testid={`button-goal-${key}`}
                    className={`flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all ${
                      goal === key
                        ? "border-violet-500 bg-violet-50 ring-2 ring-violet-200"
                        : "border-gray-200 bg-white hover:border-violet-300 hover:bg-violet-50/30"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${goal === key ? "bg-violet-600 text-white" : "bg-gray-100 text-gray-500"}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className={`font-semibold text-sm mb-1 ${goal === key ? "text-violet-700" : "text-gray-700"}`}>{label}</p>
                    <p className="text-xs text-gray-400 leading-snug">{desc}</p>
                  </button>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── STEP 3: Configure ── */}
        <AnimatePresence>
          {imageUrl && goal && (
            <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 rounded-full bg-violet-100 text-violet-600 ring-2 ring-violet-200 flex items-center justify-center text-sm font-bold">3</span>
                <h3 className="font-semibold text-gray-700">Configure Settings</h3>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-5">

                {/* ─ COMPRESS ─ */}
                {goal === "compress" && (
                  <div className="space-y-5">
                    <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg flex gap-2">
                      <Info className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-blue-700">
                        <strong>Compression</strong> makes your file smaller while trying to keep it looking the same. 
                        Set a target size below — or adjust the quality slider manually.
                      </p>
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center mb-3">
                        Target File Size
                        <Tip text="Pick the maximum size you want your final image to be. The app will compress it to fit within that limit." />
                      </Label>
                      <div className="grid grid-cols-4 gap-2">
                        {SIZE_TARGETS.map((s) => (
                          <button
                            key={s}
                            onClick={() => {
                              setTargetSize(targetSize === s ? null : s);
                              // Auto-set quality based on target
                              const sizeMap: Record<string,number> = {
                                "10KB":10,"50KB":20,"100KB":30,"500KB":50,"1MB":65,"5MB":80,"10MB":88,"100MB":95
                              };
                              if (sizeMap[s]) setQuality(sizeMap[s]);
                            }}
                            data-testid={`button-size-${s}`}
                            className={`h-10 rounded-lg text-sm font-semibold border transition-all ${
                              targetSize === s
                                ? "bg-blue-600 text-white border-blue-600 shadow"
                                : "bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                      {targetSize && (
                        <p className="mt-2 text-xs text-blue-600 font-medium">
                          Target: {targetSize} — quality set to {quality}% automatically. You can adjust below.
                        </p>
                      )}
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center mb-3">
                        Quality Level
                        <Tip text="Higher quality = larger file. Lower quality = smaller file but may look pixelated." />
                      </Label>
                      <div className="space-y-2">
                        <Slider value={[quality]} onValueChange={([v]) => { setQuality(v); setTargetSize(null); }} min={1} max={100} step={1} />
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>Smallest file (low quality)</span>
                          <span className="font-bold text-gray-700">{quality}%</span>
                          <span>Largest file (best quality)</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">
                        Output Format
                        <Tip text="WEBP gives the smallest file size. JPG is universal. PNG is lossless (no quality loss)." />
                      </Label>
                      <div className="grid grid-cols-4 gap-2">
                        {(["webp","jpg","png","avif"] as const).map((f) => (
                          <button
                            key={f}
                            onClick={() => setFormat(f)}
                            data-testid={`button-format-${f}`}
                            className={`h-10 rounded-lg text-sm font-bold uppercase border transition-all ${
                              format === f
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600"
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-gray-400">{FORMAT_DESCRIPTIONS[format]}</p>
                    </div>
                  </div>
                )}

                {/* ─ UPSCALE ─ */}
                {goal === "upscale" && (
                  <div className="space-y-5">
                    <div className="p-3 bg-violet-50 border border-violet-100 rounded-lg flex gap-2">
                      <Info className="h-4 w-4 text-violet-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-violet-700">
                        <strong>Upscaling</strong> uses AI to increase the resolution and make the image sharper and larger.
                        <br />
                        <span className="font-semibold">Note: The output file will be bigger than the original.</span> This is expected — a higher-resolution image takes more space.
                      </p>
                    </div>

                    {imageW > 0 && (
                      <div className="bg-gray-50 border border-gray-100 rounded-lg p-3 text-sm">
                        <p className="text-gray-500 mb-1">Current image size</p>
                        <p className="font-bold text-gray-800">{imageW} × {imageH} px · {formatBytes(imageSize)}</p>
                      </div>
                    )}

                    <div>
                      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center mb-3">
                        AI Upscale Factor
                        <Tip text="2x doubles the resolution. 4x quadruples it. 8x is extreme — for very small images." />
                      </Label>
                      <div className="grid grid-cols-4 gap-3">
                        {["2x","4x","8x"].map((u) => {
                          const f = parseInt(u);
                          const outW = imageW ? imageW * f : null;
                          const outH = imageH ? imageH * f : null;
                          return (
                            <button
                              key={u}
                              onClick={() => setUpscaleFactor(u)}
                              data-testid={`button-upscale-${u}`}
                              className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                                upscaleFactor === u
                                  ? "border-violet-500 bg-violet-50"
                                  : "border-gray-200 bg-white hover:border-violet-300"
                              }`}
                            >
                              <span className={`text-xl font-black ${upscaleFactor === u ? "text-violet-600" : "text-gray-600"}`}>{u}</span>
                              {outW && <span className="text-xs text-gray-400 mt-1">{outW}×{outH}</span>}
                            </button>
                          );
                        })}
                        <button
                          onClick={() => setUpscaleFactor("custom")}
                          data-testid="button-upscale-custom"
                          className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                            upscaleFactor === "custom"
                              ? "border-violet-500 bg-violet-50"
                              : "border-gray-200 bg-white hover:border-violet-300"
                          }`}
                        >
                          <span className={`text-sm font-bold ${upscaleFactor === "custom" ? "text-violet-600" : "text-gray-500"}`}>Custom</span>
                          <span className="text-xs text-gray-400 mt-1">Set target</span>
                        </button>
                      </div>
                      {upscaleFactor === "custom" && (
                        <div className="mt-3 flex gap-2 items-center">
                          <Input placeholder="Target width (px)" type="number" className="h-9 text-sm" data-testid="input-custom-width" />
                          <span className="text-gray-400">×</span>
                          <Input placeholder="Target height (px)" type="number" className="h-9 text-sm" data-testid="input-custom-height" />
                        </div>
                      )}
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">AI Enhancements (Optional)</Label>
                      <div className="space-y-3">
                        {[
                          { id: "sharpen", label: "Smart Sharpening", desc: "Makes edges and details crisper", val: aiSharpen, set: setAiSharpen },
                          { id: "denoise", label: "Noise Removal",     desc: "Removes graininess/artifacts",   val: aiDenoise, set: setAiDenoise },
                          { id: "face",    label: "Face Recovery",     desc: "Improves faces and skin tones",  val: aiFaceRecover, set: setAiFaceRecover },
                        ].map(({ id, label, desc, val, set }) => (
                          <div key={id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                            <div>
                              <p className="text-sm font-medium text-gray-700">{label}</p>
                              <p className="text-xs text-gray-400">{desc}</p>
                            </div>
                            <Switch checked={val} onCheckedChange={set} data-testid={`switch-${id}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ─ RESIZE ─ */}
                {goal === "resize" && (
                  <div className="space-y-5">
                    <div className="p-3 bg-green-50 border border-green-100 rounded-lg flex gap-2">
                      <Info className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-green-700">
                        <strong>Resize</strong> changes the pixel dimensions of your image.
                        Choose a preset or enter exact pixel values below.
                      </p>
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">
                        Preset Dimensions
                      </Label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {Object.entries(RESOLUTION_PRESETS).map(([key, { label }]) => (
                          <button
                            key={key}
                            onClick={() => handleResPreset(key)}
                            data-testid={`button-preset-${key}`}
                            className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                              resPreset === key
                                ? "bg-green-600 text-white border-green-600"
                                : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-600"
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 items-end">
                      <div className="flex-1 space-y-1">
                        <Label className="text-xs text-gray-500">Width (pixels)</Label>
                        <Input type="number" value={resW} onChange={(e) => handleResW(Number(e.target.value))} className="h-10" data-testid="input-width" />
                      </div>
                      <button
                        className="mb-0.5 px-2 py-2 rounded-lg border border-gray-200 text-gray-500 hover:border-green-400 hover:text-green-600 text-xs transition-all"
                        onClick={() => setAspectLock(!aspectLock)}
                        title={aspectLock ? "Aspect ratio locked" : "Aspect ratio unlocked"}
                        data-testid="button-aspect-lock"
                      >
                        {aspectLock ? "🔒" : "🔓"}
                      </button>
                      <div className="flex-1 space-y-1">
                        <Label className="text-xs text-gray-500">Height (pixels)</Label>
                        <Input type="number" value={resH} onChange={(e) => handleResH(Number(e.target.value))} className="h-10" data-testid="input-height" />
                      </div>
                    </div>
                    <p className="text-xs text-gray-400">
                      {aspectLock ? "🔒 Aspect ratio is locked — changing width adjusts height automatically." : "🔓 Free resize — width and height are independent."}
                    </p>

                    <div>
                      <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Output Format</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {(["webp","jpg","png","avif"] as const).map((f) => (
                          <button key={f} onClick={() => setFormat(f)} data-testid={`button-format-${f}`}
                            className={`h-9 rounded-lg text-sm font-bold uppercase border transition-all ${
                              format === f ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-600 border-gray-200 hover:border-green-400"
                            }`}>{f}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ─ CONVERT ─ */}
                {goal === "convert" && (
                  <div className="space-y-5">
                    <div className="p-3 bg-orange-50 border border-orange-100 rounded-lg flex gap-2">
                      <Info className="h-4 w-4 text-orange-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-orange-700">
                        <strong>Format Conversion</strong> keeps your image the same size and quality,
                        but changes the file type. WEBP gives the best compression for most images.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {(["jpg","png","webp","avif"] as const).map((f) => (
                        <button
                          key={f}
                          onClick={() => setFormat(f)}
                          data-testid={`button-format-${f}`}
                          className={`flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all ${
                            format === f ? "border-orange-400 bg-orange-50" : "border-gray-200 bg-white hover:border-orange-300"
                          }`}
                        >
                          <span className={`text-lg font-black uppercase mb-1 ${format === f ? "text-orange-600" : "text-gray-700"}`}>{f}</span>
                          <span className="text-xs text-gray-400 leading-snug">{FORMAT_DESCRIPTIONS[f]}</span>
                          {imageSize > 0 && (
                            <span className={`mt-2 text-xs font-semibold ${format === f ? "text-orange-600" : "text-gray-400"}`}>
                              ~{formatBytes(Math.round(imageSize * ({ jpg:0.85, png:1.2, webp:0.7, avif:0.55 }[f] ?? 1)))}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Output estimate */}
                {estimatedOutput && (
                  <div className={`flex items-start gap-3 p-3 rounded-lg border ${
                    estimatedOutput.bigger
                      ? "bg-amber-50 border-amber-200"
                      : "bg-green-50 border-green-200"
                  }`}>
                    {estimatedOutput.bigger
                      ? <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      : <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    }
                    <div className="text-sm">
                      <p className="font-semibold text-gray-700">Estimated output size: {formatBytes(estimatedOutput.bytes)}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {estimatedOutput.bigger
                          ? `This is larger than your original (${formatBytes(imageSize)}) — this is normal for upscaling/lossless formats.`
                          : `Saves about ${Math.round(((imageSize - estimatedOutput.bytes) / imageSize) * 100)}% vs original (${formatBytes(imageSize)}).`
                        }
                      </p>
                    </div>
                  </div>
                )}

                <Separator />

                {/* Generate */}
                <div className="flex items-center justify-between gap-4">
                  <div className="text-sm text-gray-500">
                    {!processing && !completed && "Ready to process. Click Generate when you're happy with the settings."}
                    {processing && <span className="text-violet-600 font-medium">Processing... {progress}%</span>}
                    {completed && <span className="text-green-600 font-medium flex items-center gap-1"><CheckCircle2 className="h-4 w-4" /> Done! Drag the slider on the preview to compare.</span>}
                  </div>
                  <Button
                    disabled={!canGenerate || processing}
                    onClick={handleGenerate}
                    className="bg-violet-600 hover:bg-violet-700 text-white h-11 px-8 flex-shrink-0"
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

        {/* ── STEP 4: Results ── */}
        <AnimatePresence>
          {completed && imageUrl && (
            <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold">✓</span>
                <h3 className="font-semibold text-gray-700">Result — Before / After Preview</h3>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                {/* Before/After image */}
                <div className="relative bg-gray-100" style={{ aspectRatio: "16/9" }}>
                  {/* Original (right side) */}
                  <img src={imageUrl} alt="Original" className="absolute inset-0 w-full h-full object-contain" />

                  {/* Optimized (left side, clipped) */}
                  <div
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                    style={{ clipPath: `inset(0 ${100 - compareSlider}% 0 0)` }}
                  >
                    <img
                      src={imageUrl}
                      alt="Optimized"
                      className="absolute inset-0 w-full h-full object-contain"
                      style={{
                        filter: goal === "compress"
                          ? `contrast(1.02) saturate(1.05)`
                          : goal === "upscale"
                          ? `contrast(1.05) saturate(1.1) brightness(1.02) sharpness(1.5)`
                          : undefined
                      }}
                    />
                    <div className="absolute inset-0 bg-violet-900/5 pointer-events-none" />
                  </div>

                  {/* Slider divider */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg z-20 pointer-events-none"
                    style={{ left: `${compareSlider}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white border-2 border-violet-500 shadow-xl flex items-center justify-center">
                      <svg className="w-4 h-4 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
                      </svg>
                    </div>
                  </div>
                  <input
                    type="range" min={0} max={100} value={compareSlider}
                    onChange={(e) => setCompareSlider(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    data-testid="slider-compare"
                  />

                  <div className="absolute top-3 left-3 z-10 bg-violet-600 text-white text-xs px-2.5 py-1 rounded-full font-bold shadow">Optimized</div>
                  <div className="absolute top-3 right-3 z-10 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full font-bold backdrop-blur-sm">Original</div>
                  <p className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 bg-black/40 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                    ← Drag to compare →
                  </p>
                </div>

                {/* Result details */}
                <div className="p-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                    <div className="bg-red-50 border border-red-100 rounded-xl p-3">
                      <p className="text-xs text-gray-400 mb-1">Original Size</p>
                      <p className="font-bold text-red-500">{formatBytes(imageSize)}</p>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                      <p className="text-xs text-green-600 mb-1">Output Size</p>
                      <p className="font-bold text-green-700">
                        {estimatedOutput ? formatBytes(estimatedOutput.bytes) : "—"}
                      </p>
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                      <p className="text-xs text-gray-400 mb-1">Resolution</p>
                      <p className="font-bold text-gray-700">
                        {goal === "upscale"
                          ? `${imageW * parseInt(upscaleFactor || "2")} × ${imageH * parseInt(upscaleFactor || "2")} px`
                          : goal === "resize"
                          ? `${resW} × ${resH} px`
                          : `${imageW} × ${imageH} px`}
                      </p>
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
                      <p className="text-xs text-gray-400 mb-1">Format</p>
                      <p className="font-bold text-gray-700 uppercase">{format}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button className="bg-violet-600 hover:bg-violet-700 text-white h-10 px-6" data-testid="button-download">
                      <Download className="mr-2 h-4 w-4" /> Download Image
                    </Button>
                    <Button variant="outline" className="h-10 px-5 text-gray-600" data-testid="button-download-zip">
                      <FileArchive className="mr-2 h-4 w-4" /> Download ZIP
                    </Button>
                    <Button
                      variant="ghost"
                      className="h-10 text-gray-500"
                      onClick={() => { setCompleted(false); setProgress(0); }}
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

        {/* bottom padding */}
        <div className="h-8" />
      </div>
    </div>
  );
}
