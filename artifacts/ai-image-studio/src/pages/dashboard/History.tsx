import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Download, Trash2, SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";

const historyData = [
  { id: 1, filename: "hero-bg-v2.jpg", res: "3840x2160", format: "WEBP", size: "845 KB", date: "2 mins ago", status: "Completed" },
  { id: 2, filename: "product-01.png", res: "1080x1080", format: "AVIF", size: "120 KB", date: "1 hour ago", status: "Completed" },
  { id: 3, filename: "team-photo-raw.nef", res: "4000x3000", format: "JPG", size: "2.4 MB", date: "3 hours ago", status: "Completed" },
  { id: 4, filename: "logo-transparent.png", res: "512x512", format: "WEBP", size: "45 KB", date: "Yesterday", status: "Completed" },
  { id: 5, filename: "blog-header.jpg", res: "1200x630", format: "JPG", size: "150 KB", date: "Yesterday", status: "Failed" },
  { id: 6, filename: "dashboard-mockup.png", res: "2560x1440", format: "WEBP", size: "450 KB", date: "Oct 24, 2023", status: "Completed" },
  { id: 7, filename: "avatar-batch.zip", res: "Multi", format: "ZIP", size: "4.2 MB", date: "Oct 23, 2023", status: "Completed" },
  { id: 8, filename: "icon-set.svg", res: "64x64", format: "SVG", size: "12 KB", date: "Oct 21, 2023", status: "Completed" },
];

export default function History() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Processing History</h1>
          <p className="text-muted-foreground mt-1">Review and redownload past optimizations (kept for 30 days).</p>
        </div>
      </div>

      <Card className="border-border shadow-sm">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search filenames..." className="pl-9 bg-background" />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="outline" className="flex-1 sm:flex-none">
              <SlidersHorizontal className="mr-2 h-4 w-4" /> Filter
            </Button>
            <Button variant="outline" className="flex-1 sm:flex-none text-destructive hover:text-destructive">
              <Trash2 className="mr-2 h-4 w-4" /> Clear All
            </Button>
          </div>
        </div>

        <div className="rounded-md">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Filename</TableHead>
                <TableHead>Resolution</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Final Size</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {historyData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.filename}</TableCell>
                  <TableCell className="text-muted-foreground">{row.res}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono text-xs">{row.format}</Badge>
                  </TableCell>
                  <TableCell>{row.size}</TableCell>
                  <TableCell className="text-muted-foreground">{row.date}</TableCell>
                  <TableCell>
                    {row.status === "Completed" ? (
                      <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20">Completed</Badge>
                    ) : (
                      <Badge variant="destructive" className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20">Failed</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" disabled={row.status === "Failed"}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}