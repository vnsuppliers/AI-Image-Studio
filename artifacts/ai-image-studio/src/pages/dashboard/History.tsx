import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Download, Trash2, CheckCircle2, XCircle, Clock, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";

const ALL_HISTORY = [
  { id: 1,  filename: "hero-bg-v2.jpg",         goal: "Compress",  format: "WEBP", origSize: "3.2 MB", outSize: "845 KB", savings: "74%", res: "3840×2160", date: "Today, 10:42 AM",  status: "Completed" },
  { id: 2,  filename: "product-01.png",          goal: "Convert",   format: "AVIF", origSize: "540 KB", outSize: "120 KB", savings: "78%", res: "1080×1080", date: "Today, 09:15 AM",  status: "Completed" },
  { id: 3,  filename: "team-photo-raw.jpg",       goal: "Upscale",   format: "JPG",  origSize: "1.1 MB", outSize: "4.4 MB", savings: "—",   res: "8000×6000", date: "Today, 08:00 AM",  status: "Completed" },
  { id: 4,  filename: "logo-transparent.png",     goal: "Sharpen",   format: "PNG",  origSize: "180 KB", outSize: "190 KB", savings: "—",   res: "512×512",   date: "Yesterday",         status: "Completed" },
  { id: 5,  filename: "blog-header.jpg",          goal: "Compress",  format: "JPG",  origSize: "2.8 MB", outSize: "—",      savings: "—",   res: "1200×630",  date: "Yesterday",         status: "Failed"    },
  { id: 6,  filename: "dashboard-mockup.png",     goal: "Resize",    format: "WEBP", origSize: "1.8 MB", outSize: "450 KB", savings: "75%", res: "2560×1440", date: "Jun 17, 2026",      status: "Completed" },
  { id: 7,  filename: "social-pack-batch.zip",    goal: "Compress",  format: "ZIP",  origSize: "14.2 MB", outSize: "4.2 MB", savings: "70%", res: "Multi",    date: "Jun 16, 2026",      status: "Completed" },
  { id: 8,  filename: "icon-set-v3.png",          goal: "Convert",   format: "SVG",  origSize: "45 KB",  outSize: "12 KB",  savings: "73%", res: "64×64",     date: "Jun 15, 2026",      status: "Completed" },
  { id: 9,  filename: "portrait-blur.jpg",        goal: "Sharpen",   format: "WEBP", origSize: "3.4 MB", outSize: "3.5 MB", savings: "—",   res: "3000×4000", date: "Jun 14, 2026",      status: "Completed" },
  { id: 10, filename: "product-gallery-2.png",    goal: "Upscale",   format: "PNG",  origSize: "800 KB", outSize: "3.1 MB", savings: "—",   res: "4320×2880", date: "Jun 12, 2026",      status: "Completed" },
  { id: 11, filename: "banner-ad-v4.jpg",         goal: "Resize",    format: "JPG",  origSize: "920 KB", outSize: "—",      savings: "—",   res: "—",         date: "Jun 11, 2026",      status: "Failed"    },
  { id: 12, filename: "avatar-hi-res.png",        goal: "Compress",  format: "WEBP", origSize: "5.1 MB", outSize: "310 KB", savings: "94%", res: "400×400",   date: "Jun 10, 2026",      status: "Completed" },
];

const FORMATS = ["All Formats", "WEBP", "JPG", "PNG", "AVIF", "ZIP", "SVG"];
const GOALS   = ["All Goals", "Compress", "Upscale", "Resize", "Convert", "Sharpen"];
const DATES   = ["All Time", "Today", "Yesterday", "This Week", "This Month"];

export default function History() {
  const [search,    setSearch]    = useState("");
  const [filterFmt, setFilterFmt] = useState("All Formats");
  const [filterGoal,setFilterGoal]= useState("All Goals");
  const [filterDate,setFilterDate]= useState("All Time");
  const [filterStat,setFilterStat]= useState("All");

  const filtered = useMemo(() => {
    return ALL_HISTORY.filter((row) => {
      if (search && !row.filename.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterFmt  !== "All Formats" && row.format !== filterFmt)  return false;
      if (filterGoal !== "All Goals"   && row.goal   !== filterGoal) return false;
      if (filterStat !== "All"         && row.status !== filterStat) return false;
      if (filterDate === "Today"     && !row.date.startsWith("Today"))     return false;
      if (filterDate === "Yesterday" && !row.date.startsWith("Yesterday")) return false;
      return true;
    });
  }, [search, filterFmt, filterGoal, filterDate, filterStat]);

  const completedCount = ALL_HISTORY.filter(r => r.status === "Completed").length;
  const failedCount    = ALL_HISTORY.filter(r => r.status === "Failed").length;

  const clearFilters = () => {
    setSearch(""); setFilterFmt("All Formats"); setFilterGoal("All Goals");
    setFilterDate("All Time"); setFilterStat("All");
  };

  const isFiltered = search || filterFmt !== "All Formats" || filterGoal !== "All Goals"
    || filterDate !== "All Time" || filterStat !== "All";

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Processing History</h1>
          <p className="text-gray-500 text-sm mt-1">All your past optimizations — kept for 30 days.</p>
        </div>
        <Link href="/dashboard/studio">
          <Button className="bg-violet-600 hover:bg-violet-700 text-white h-9 px-5 text-sm">
            + New Optimization
          </Button>
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total",      value: ALL_HISTORY.length, icon: Clock,        color: "text-gray-700",  bg: "bg-gray-50  border-gray-200"  },
          { label: "Completed",  value: completedCount,      icon: CheckCircle2, color: "text-green-700", bg: "bg-green-50 border-green-200" },
          { label: "Failed",     value: failedCount,         icon: XCircle,      color: "text-red-500",   bg: "bg-red-50   border-red-200"   },
          { label: "This Week",  value: ALL_HISTORY.filter(r => r.date.startsWith("Today") || r.date.startsWith("Yesterday")).length, icon: Download, color: "text-violet-700", bg: "bg-violet-50 border-violet-200" },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className={`flex items-center gap-3 rounded-xl border p-4 ${bg}`}>
            <Icon className={`h-5 w-5 flex-shrink-0 ${color}`} />
            <div>
              <p className={`text-xl font-bold ${color}`}>{value}</p>
              <p className="text-xs text-gray-400">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <Card className="border-gray-200 shadow-sm">
        {/* Filter bar */}
        <div className="p-4 border-b border-gray-100 space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by filename..."
              className="pl-10 bg-gray-50 border-gray-200 focus:bg-white h-10"
            />
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
              <Filter className="h-3.5 w-3.5" /> Filters:
            </span>

            {/* Status */}
            <div className="flex rounded-lg border border-gray-200 overflow-hidden bg-white">
              {["All", "Completed", "Failed"].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilterStat(s)}
                  className={`px-3 py-1.5 text-xs font-medium transition-all border-r last:border-0 border-gray-200 ${
                    filterStat === s
                      ? s === "Completed" ? "bg-green-600 text-white" : s === "Failed" ? "bg-red-500 text-white" : "bg-violet-600 text-white"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Format */}
            <Select value={filterFmt} onValueChange={setFilterFmt}>
              <SelectTrigger className="h-8 w-36 text-xs border-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FORMATS.map(f => <SelectItem key={f} value={f} className="text-xs">{f}</SelectItem>)}
              </SelectContent>
            </Select>

            {/* Goal */}
            <Select value={filterGoal} onValueChange={setFilterGoal}>
              <SelectTrigger className="h-8 w-36 text-xs border-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {GOALS.map(g => <SelectItem key={g} value={g} className="text-xs">{g}</SelectItem>)}
              </SelectContent>
            </Select>

            {/* Date */}
            <Select value={filterDate} onValueChange={setFilterDate}>
              <SelectTrigger className="h-8 w-36 text-xs border-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DATES.map(d => <SelectItem key={d} value={d} className="text-xs">{d}</SelectItem>)}
              </SelectContent>
            </Select>

            {isFiltered && (
              <button onClick={clearFilters} className="text-xs text-violet-600 hover:underline ml-1">
                Clear all
              </button>
            )}

            <span className="ml-auto text-xs text-gray-400">
              {filtered.length} of {ALL_HISTORY.length} results
            </span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 hover:bg-gray-50">
                <TableHead className="text-xs text-gray-500 font-semibold">Filename</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Goal</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Format</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Original</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Output</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Saved</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Resolution</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Date</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold">Status</TableHead>
                <TableHead className="text-xs text-gray-500 font-semibold text-right">Download</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-12 text-gray-400">
                    <Search className="h-8 w-8 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No results found</p>
                    <p className="text-sm mt-1">Try adjusting your filters</p>
                    <button onClick={clearFilters} className="mt-3 text-violet-600 text-sm hover:underline">Clear filters</button>
                  </TableCell>
                </TableRow>
              ) : filtered.map((row) => (
                <TableRow key={row.id} className="hover:bg-gray-50/70 transition-colors">
                  <TableCell className="font-medium text-gray-800 text-sm max-w-[160px] truncate">{row.filename}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs font-medium border-violet-200 text-violet-600 bg-violet-50">
                      {row.goal}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono text-xs text-gray-600">{row.format}</Badge>
                  </TableCell>
                  <TableCell className="text-gray-500 text-sm">{row.origSize}</TableCell>
                  <TableCell className="text-gray-700 text-sm font-medium">{row.outSize}</TableCell>
                  <TableCell>
                    {row.savings !== "—" ? (
                      <span className="text-green-600 text-xs font-bold">↓ {row.savings}</span>
                    ) : (
                      <span className="text-amber-500 text-xs font-bold">↑ larger</span>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-500 text-xs font-mono">{row.res}</TableCell>
                  <TableCell className="text-gray-400 text-xs whitespace-nowrap">{row.date}</TableCell>
                  <TableCell>
                    {row.status === "Completed" ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5">
                        <CheckCircle2 className="h-3 w-3" /> Done
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-full px-2 py-0.5">
                        <XCircle className="h-3 w-3" /> Failed
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={row.status === "Failed"}
                      className="h-8 px-3 text-xs text-violet-600 hover:text-violet-700 hover:bg-violet-50 disabled:opacity-30"
                    >
                      <Download className="h-3.5 w-3.5 mr-1" /> Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {filtered.length > 0 && (
          <div className="p-4 border-t border-gray-100 flex justify-between items-center">
            <p className="text-xs text-gray-400">
              Showing {filtered.length} result{filtered.length !== 1 ? "s" : ""} · History kept for 30 days
            </p>
            <Button variant="outline" size="sm" className="h-8 text-xs text-red-500 border-red-200 hover:bg-red-50">
              <Trash2 className="h-3.5 w-3.5 mr-1.5" /> Clear All History
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
