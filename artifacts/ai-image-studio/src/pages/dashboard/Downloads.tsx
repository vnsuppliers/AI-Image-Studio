import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, DownloadCloud, FileIcon, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

const downloadsData = [
  { id: 1, name: "Project_Alpha_Assets.zip", type: "Archive", size: "45.2 MB", date: "Oct 28, 2023", downloads: 3 },
  { id: 2, name: "social-media-pack-v2.zip", type: "Archive", size: "12.8 MB", date: "Oct 25, 2023", downloads: 1 },
  { id: 3, name: "hero-images-optimized.zip", type: "Archive", size: "8.4 MB", date: "Oct 22, 2023", downloads: 5 },
  { id: 4, name: "logo-variants.zip", type: "Archive", size: "1.2 MB", date: "Oct 15, 2023", downloads: 2 },
  { id: 5, name: "product-gallery-webp.zip", type: "Archive", size: "24.5 MB", date: "Oct 10, 2023", downloads: 1 },
];

export default function Downloads() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Downloads</h1>
          <p className="text-muted-foreground mt-1">Manage and access your batched zip downloads.</p>
        </div>
      </div>

      <Card className="border-border shadow-sm">
        <div className="p-4 border-b border-border flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search archives..." className="pl-9 bg-background" />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="rounded-md">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Archive Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Total Size</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>DL Count</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {downloadsData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <FileIcon className="h-4 w-4 text-primary" />
                    {row.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{row.type}</TableCell>
                  <TableCell>{row.size}</TableCell>
                  <TableCell className="text-muted-foreground">{row.date}</TableCell>
                  <TableCell className="text-muted-foreground">{row.downloads}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" title="Copy Link">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                      <Button variant="secondary" size="sm">
                        <DownloadCloud className="mr-2 h-4 w-4" /> Download
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        <div className="p-4 border-t border-border flex justify-end">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" className="cursor-not-allowed opacity-50" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </Card>
    </div>
  );
}