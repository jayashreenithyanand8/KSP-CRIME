import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import {
  UploadCloud,
  FileText,
  Image as ImageIcon,
  Sparkles,
  Search,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/documents")({
  component: DocumentsPage,
});

const DOCS = [
  {
    id: "d1",
    name: "witness_statement_manoj.pdf",
    kind: "pdf",
    size: "1.2 MB",
    status: "extracted" as const,
    progress: 100,
    entities: { persons: 3, phones: 2, vehicles: 1, addresses: 2 },
  },
  {
    id: "d2",
    name: "cctv_snapshot_003.jpg",
    kind: "image",
    size: "3.4 MB",
    status: "processing" as const,
    progress: 72,
    entities: { persons: 2, phones: 0, vehicles: 1, addresses: 0 },
  },
  {
    id: "d3",
    name: "bank_statement_ravi.pdf",
    kind: "pdf",
    size: "820 KB",
    status: "extracted" as const,
    progress: 100,
    entities: { persons: 1, phones: 1, vehicles: 0, addresses: 1 },
  },
];

function DocumentsPage() {
  const [drag, setDrag] = useState(false);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    toast.success(`${e.dataTransfer.files.length} file(s) queued for OCR`);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Document intelligence"
        title="Documents"
        description="Upload PDFs and images — we OCR, extract entities and summarize each document."
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        className={cn(
          "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-colors",
          drag
            ? "border-primary bg-primary/10"
            : "border-white/15 bg-card/40 hover:border-primary/40 hover:bg-primary/5",
        )}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary">
          <UploadCloud className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-base font-semibold">Drag &amp; drop files here</h3>
        <p className="mt-1 max-w-md text-xs text-muted-foreground">
          Supports PDF, JPG and PNG up to 50 MB. Documents are OCR'd, entities extracted, and summarized
          automatically. All content stays inside KSP infrastructure.
        </p>
        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90">
          Browse files
          <input type="file" multiple className="hidden" onChange={() => toast.success("Upload queued")} />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryTile label="Documents" value="4,281" />
        <SummaryTile label="Processed today" value="127" />
        <SummaryTile label="Entities extracted" value="38,204" />
        <SummaryTile label="Avg. OCR accuracy" value="97.4%" />
      </div>

      <Card className="glass border-white/10">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-base">Recent documents</CardTitle>
          <div className="relative w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search inside documents…" className="h-8 border-white/10 bg-secondary/40 pl-8 text-xs" />
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {DOCS.map((d) => (
            <div key={d.id} className="rounded-xl border border-white/10 bg-secondary/30 p-4">
              <div className="flex items-center gap-4">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg",
                  d.kind === "pdf" ? "bg-primary/15 text-primary" : "bg-emerald-500/15 text-emerald-400")}>
                  {d.kind === "pdf" ? <FileText className="h-5 w-5" /> : <ImageIcon className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{d.name}</div>
                  <div className="text-[11px] text-muted-foreground">{d.size} · {d.kind.toUpperCase()}</div>
                </div>
                {d.status === "processing" ? (
                  <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning">
                    <Loader2 className="mr-1 h-3 w-3 animate-spin" /> Processing
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-success/40 bg-success/10 text-success">
                    <CheckCircle2 className="mr-1 h-3 w-3" /> Extracted
                  </Badge>
                )}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-[220px_minmax(0,1fr)]">
                <div>
                  <div className="mb-1 text-[10px] uppercase tracking-wider text-muted-foreground">OCR progress</div>
                  <Progress value={d.progress} className="h-1.5" />
                  <div className="mt-1 text-[11px] tabular-nums text-muted-foreground">{d.progress}%</div>
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                    <Sparkles className="h-3 w-3 text-primary" /> Extracted entities
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Chip label={`${d.entities.persons} persons`} tone="danger" />
                    <Chip label={`${d.entities.phones} phones`} tone="info" />
                    <Chip label={`${d.entities.vehicles} vehicles`} tone="warning" />
                    <Chip label={`${d.entities.addresses} addresses`} tone="success" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryTile({ label, value }: { label: string; value: string }) {
  return (
    <Card className="glass border-white/10">
      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="mt-1 text-xl font-semibold tabular-nums">{value}</div>
      </CardContent>
    </Card>
  );
}

function Chip({ label, tone }: { label: string; tone: "danger" | "info" | "warning" | "success" }) {
  const map = {
    danger: "border-destructive/40 bg-destructive/10 text-destructive",
    info: "border-info/40 bg-info/10 text-info",
    warning: "border-warning/40 bg-warning/10 text-warning",
    success: "border-success/40 bg-success/10 text-success",
  } as const;
  return <Badge variant="outline" className={cn("text-[10.5px]", map[tone])}>{label}</Badge>;
}
