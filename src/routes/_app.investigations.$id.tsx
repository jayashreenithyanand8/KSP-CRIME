import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  User,
  Users,
  FileText,
  Sparkles,
  Car,
  Phone,
  Clock,
  ChevronRight,
  Download,
  Share2,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { firs, suspects } from "@/lib/mock-data";
import { PriorityBadge, StatusBadge } from "@/components/priority-badge";
import { format } from "date-fns";

export const Route = createFileRoute("/_app/investigations/$id")({
  loader: ({ params }) => {
    const fir = firs.find((f) => f.id === params.id);
    if (!fir) throw notFound();
    return { fir };
  },
  component: InvestigationDetail,
  notFoundComponent: () => (
    <div className="py-20 text-center text-sm text-muted-foreground">Case not found.</div>
  ),
});

const timeline = [
  { time: "Nov 14, 09:20", event: "FIR filed at HSR Layout PS", actor: "Duty Officer" },
  { time: "Nov 14, 11:45", event: "Scene of crime photographed & catalogued", actor: "Forensic team" },
  { time: "Nov 14, 15:10", event: "CCTV footage secured from residence complex", actor: "Insp. R. Kavitha" },
  { time: "Nov 15, 10:30", event: "Two witnesses interviewed", actor: "SI. B. Ashwin" },
  { time: "Nov 16, 14:00", event: "ANPR match on vehicle KA01AB1234", actor: "AI Copilot" },
  { time: "Nov 18, 09:00", event: "Suspect identified — Ravi Shankar", actor: "AI Copilot" },
];

const evidence = [
  { name: "CCTV_Entrance_20251114.mp4", type: "video", size: "42.8 MB", ocr: "processed" },
  { name: "witness_statement_manoj.pdf", type: "document", size: "1.2 MB", ocr: "extracted" },
  { name: "fingerprint_scan_01.png", type: "image", size: "3.4 MB", ocr: "flagged" },
  { name: "forensic_report.pdf", type: "document", size: "820 KB", ocr: "extracted" },
];

function InvestigationDetail() {
  const { fir } = Route.useLoaderData();
  const caseSuspects = suspects.filter((s) => fir.suspects.includes(s.id));

  return (
    <div className="space-y-6">
      <Link to="/investigations" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to investigations
      </Link>

      <PageHeader
        eyebrow={fir.firNo}
        title={fir.title}
        description={`${fir.district} · ${fir.station} · Reported ${format(new Date(fir.reportedAt), "d MMM yyyy · HH:mm")}`}
        actions={
          <>
            <div className="flex items-center gap-2 pr-2">
              <PriorityBadge priority={fir.priority} />
              <StatusBadge value={fir.status} />
            </div>
            <Button variant="outline" size="sm" className="gap-1.5"><Share2 className="h-3.5 w-3.5" /> Share</Button>
            <Button size="sm" className="gap-1.5 bg-primary hover:bg-primary/90"><Download className="h-3.5 w-3.5" /> Export</Button>
          </>
        }
      />

      {/* AI Summary banner */}
      <Card className="border-primary/25 bg-gradient-to-br from-primary/10 via-card/60 to-card/80">
        <CardContent className="flex items-start gap-4 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-semibold">AI case summary</div>
              <Badge variant="outline" className="border-success/40 bg-success/10 text-success">92% confidence</Badge>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              High-probability match with 3 other burglaries in HSR Layout / Koramangala area over the past 30 days.
              Vehicle KA01AB1234 and phone +91 98450 12233 recur across incidents. Primary suspect: Ravi Shankar,
              currently wanted in 7 open cases. Recommended action: prioritize apprehension and cross-check
              associates via knowledge graph.
            </p>
            <Progress value={92} className="mt-3 h-1.5" />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview">
        <TabsList className="bg-secondary/40">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="suspects">Suspects</TabsTrigger>
          <TabsTrigger value="evidence">Evidence</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="related">Related cases</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-4 grid gap-4 lg:grid-cols-3">
          <Card className="glass border-white/10 lg:col-span-2">
            <CardHeader><CardTitle className="text-base">Crime details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                <Field label="Crime type" value={fir.crimeType} />
                <Field label="District" value={fir.district} />
                <Field label="Station" value={fir.station} />
                <Field label="Investigating officer" value={fir.io} />
                <Field label="Reported at" value={format(new Date(fir.reportedAt), "d MMM yyyy, HH:mm")} />
                <Field label="FIR number" value={fir.firNo} />
              </div>
              <div className="rounded-xl border border-white/10 bg-secondary/40 p-4 text-sm leading-relaxed">
                {fir.summary}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {fir.vehicles && fir.vehicles.length > 0 && (
                  <ChipGroup icon={Car} label="Vehicles" items={fir.vehicles} tone="warning" />
                )}
                {fir.phones && fir.phones.length > 0 && (
                  <ChipGroup icon={Phone} label="Phones" items={fir.phones} tone="info" />
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-white/10">
            <CardHeader><CardTitle className="text-base">Victims &amp; witnesses</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {fir.victims.map((v: string) => (
                <div key={v} className="flex items-center gap-3 rounded-lg border border-white/10 bg-secondary/40 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500/20 text-teal-300">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{v}</div>
                    <div className="text-[11px] text-muted-foreground">Victim · statement recorded</div>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-secondary/40 p-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted/50 text-muted-foreground">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-medium">2 witnesses</div>
                  <div className="text-[11px] text-muted-foreground">Statements on file</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suspects" className="mt-4">
          <Card className="glass border-white/10">
            <CardContent className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
              {caseSuspects.length === 0 && (
                <div className="col-span-full py-8 text-center text-sm text-muted-foreground">
                  No suspects identified yet.
                </div>
              )}
              {caseSuspects.map((s) => (
                <div key={s.id} className="rounded-xl border border-white/10 bg-secondary/40 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/20 text-destructive">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{s.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {s.aka ? `AKA ${s.aka} · ` : ""}Age {s.age} · {s.gender}
                      </div>
                    </div>
                    <StatusBadge value={s.status} />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
                    <div><span className="text-foreground">{s.cases}</span> open cases</div>
                    <div>{s.district}</div>
                    {s.phone && <div className="col-span-2 font-mono">{s.phone}</div>}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="evidence" className="mt-4">
          <Card className="glass border-white/10">
            <CardContent className="p-0">
              <ul className="divide-y divide-border/70">
                {evidence.map((e) => (
                  <li key={e.name} className="flex items-center gap-4 px-4 py-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{e.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {e.type} · {e.size}
                      </div>
                    </div>
                    <Badge variant="outline" className="border-success/40 bg-success/10 text-success">
                      {e.ocr}
                    </Badge>
                    <Button variant="ghost" size="sm">View</Button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="mt-4">
          <Card className="glass border-white/10">
            <CardContent className="p-6">
              <ol className="relative space-y-5 border-l border-primary/30 pl-5">
                {timeline.map((t, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[27px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary/25 ring-2 ring-background">
                      <Clock className="h-2.5 w-2.5 text-primary" />
                    </span>
                    <div className="text-[11px] font-mono text-muted-foreground">{t.time}</div>
                    <div className="text-sm font-medium">{t.event}</div>
                    <div className="text-[11px] text-muted-foreground">{t.actor}</div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="related" className="mt-4">
          <Card className="glass border-white/10">
            <CardContent className="grid gap-3 p-4 sm:grid-cols-2">
              {firs.filter((x) => x.id !== fir.id).slice(0, 4).map((r) => (
                <Link
                  key={r.id}
                  to="/investigations/$id"
                  params={{ id: r.id }}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-secondary/40 p-4 hover:border-primary/40"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-muted-foreground">{r.firNo}</div>
                    <div className="mt-0.5 truncate text-sm font-medium">{r.title}</div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      {r.district}
                      <Calendar className="ml-2 mr-1 inline h-3 w-3" />
                      {format(new Date(r.reportedAt), "d MMM")}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </Link>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-0.5 truncate text-sm">{value}</div>
    </div>
  );
}

function ChipGroup({
  icon: Icon,
  label,
  items,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  items: string[];
  tone: "warning" | "info";
}) {
  const cls = tone === "warning" ? "border-warning/40 bg-warning/10 text-warning" : "border-info/40 bg-info/10 text-info";
  return (
    <div className="rounded-xl border border-white/10 bg-secondary/40 p-3">
      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((v) => (
          <Badge key={v} variant="outline" className={`font-mono ${cls}`}>{v}</Badge>
        ))}
      </div>
    </div>
  );
}
