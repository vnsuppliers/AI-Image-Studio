import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, DownloadCloud, FileIcon, ExternalLink, Copy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { useState, useMemo } from "react";

const allDownloads = [
  { id: 1,  name: "Project_Alpha_Assets.zip",      size: "45.2 MB", created: "2024-10-28", downloads: 3 },
  { id: 2,  name: "social-media-pack-v2.zip",      size: "12.8 MB", created: "2024-10-25", downloads: 1 },
  { id: 3,  name: "hero-images-optimized.zip",     size: "8.4 MB",  created: "2024-10-22", downloads: 5 },
  { id: 4,  name: "logo-variants.zip",             size: "1.2 MB",  created: "2024-10-15", downloads: 2 },
  { id: 5,  name: "product-gallery-webp.zip",      size: "24.5 MB", created: "2024-10-10", downloads: 1 },
  { id: 6,  name: "ecommerce-banners.zip",         size: "18.3 MB", created: "2024-09-30", downloads: 4 },
  { id: 7,  name: "team-photos-compressed.zip",    size: "33.1 MB", created: "2024-09-22", downloads: 2 },
  { id: 8,  name: "blog-header-set.zip",           size: "6.7 MB",  created: "2024-09-14", downloads: 1 },
  { id: 9,  name: "icon-pack-avif.zip",            size: "2.1 MB",  created: "2024-08-31", downloads: 7 },
  { id: 10, name: "landing-page-assets.zip",       size: "55.9 MB", created: "2024-08-20", downloads: 3 },
  { id: 11, name: "portfolio-hi-res.zip",          size: "92.4 MB", created: "2024-08-10", downloads: 1 },
  { id: 12, name: "marketing-q3-pack.zip",         size: "14.6 MB", created: "2024-07-25", downloads: 6 },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const PAGE_SIZE = 6;

export default function Downloads() {
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [page, setPage] = useState(1);

  const now = new Date();

  const filtered = useMemo(() => {
    return allDownloads.filter((row) => {
      const matchSearch = row.name.toLowerCase().includes(search.toLowerCase());

      let matchDate = true;
      const created = new Date(row.created);
      const diffDays = Math.floor((now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
      if (dateFilter === "7")  matchDate = diffDays <= 7;
      if (dateFilter === "30") matchDate = diffDays <= 30;

      return matchSearch && matchDate;
    });
  }, [search, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageData = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSearch = (v: string) => { setSearch(v); setPage(1); };
  const handleDate  = (v: string) => { setDateFilter(v); setPage(1); };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Downloads</h1>
        <p className="text-muted-foreground mt-1">Manage and access your batched zip archives.</p>
      </div>

      <Card className="border-border shadow-sm">
        <div className="p-4 border-b border-border flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search archives…"
              className="pl-9 bg-background"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
          <Select value={dateFilter} onValueChange={handleDate}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="7">Last 7 Days</SelectItem>
              <SelectItem value="30">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="rounded-md">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Archive Name</TableHead>
                <TableHead>Total Size</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Downloads</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                    No archives match your search.
                  </TableCell>
                </TableRow>
              ) : (
                pageData.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <FileIcon className="h-4 w-4 text-primary flex-shrink-0" />
                        {row.name}
                      </div>
                    </TableCell>
                    <TableCell>{row.size}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(row.created)}</TableCell>
                    <TableCell className="text-muted-foreground">{row.downloads}×</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Copy link"
                          onClick={() => {
                            toast({ title: "Link copied", description: `Share link for ${row.name} is ready.` });
                          }}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            toast({ title: "Download started", description: `${row.name} (${row.size}) is downloading.` });
                          }}
                        >
                          <DownloadCloud className="mr-2 h-4 w-4" /> Download
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Showing {pageData.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length} archives
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            {Array.from({ length: totalPages }, (_, i) => (
              <Button
                key={i}
                variant={safePage === i + 1 ? "default" : "outline"}
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
