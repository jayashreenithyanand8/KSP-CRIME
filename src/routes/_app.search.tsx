import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Filter, ArrowRight, User, Car, Phone, FileText, MapPin } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { firs, suspects } from "@/lib/mock-data";
import { PriorityBadge, StatusBadge } from "@/components/priority-badge";

export const Route = createFileRoute("/_app/search")({
  component: SearchPage,
});

const FILTERS = ["All", "FIR", "Name", "Vehicle", "Mobile", "Aadhaar", "Address", "Crime Type"];

function SearchPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Universal search"
        title="Crime Search"
        description="Search across FIRs, suspects, vehicles, phones, Aadhaar and more."
      />

      <Card className="glass border-white/10">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search FIR, name, vehicle no., mobile, Aadhaar, address, crime type…"
              className="h-14 border-white/10 bg-secondary/40 pl-12 pr-4 text-base"
              autoFocus
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors " +
                  (filter === f
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-white/10 bg-secondary/50 text-muted-foreground hover:text-foreground")
                }
              >
                {f}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {q ? `Results for "${q}"` : "Suggested results"}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {firs.slice(0, 4).map((f) => (
          <Link
            key={f.id}
            to="/investigations/$id"
            params={{ id: f.id }}
            className="group"
          >
            <Card className="glass h-full border-white/10 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
              <CardContent className="p-5">
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-primary/40 bg-primary/10 text-[10px] uppercase tracking-wider text-primary">
                      <FileText className="mr-1 h-3 w-3" /> FIR
                    </Badge>
                    <span className="font-mono text-[11px] text-muted-foreground">{f.firNo}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </div>
                <div className="text-sm font-semibold">{f.title}</div>
                <div className="mt-1 text-xs text-muted-foreground">
                  <MapPin className="mr-1 inline h-3 w-3" />
                  {f.district} · {f.station}
                </div>
                <p className="mt-3 line-clamp-2 text-xs text-muted-foreground">{f.summary}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <PriorityBadge priority={f.priority} />
                  <StatusBadge value={f.status} />
                  {f.vehicles?.map((v) => (
                    <Badge key={v} variant="outline" className="border-warning/40 bg-warning/10 font-mono text-[10px] text-warning">
                      <Car className="mr-1 h-3 w-3" /> {v}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}

        {suspects.slice(0, 4).map((s) => (
          <Card key={s.id} className="glass border-white/10 transition-all hover:-translate-y-0.5 hover:border-primary/40">
            <CardContent className="p-5">
              <div className="mb-2 flex items-center justify-between">
                <Badge variant="outline" className="border-destructive/40 bg-destructive/10 text-[10px] uppercase tracking-wider text-destructive">
                  <User className="mr-1 h-3 w-3" /> Suspect
                </Badge>
                <StatusBadge value={s.status} />
              </div>
              <div className="text-sm font-semibold">{s.name}</div>
              <div className="mt-1 text-xs text-muted-foreground">
                {s.aka ? `AKA ${s.aka} · ` : ""}Age {s.age} · {s.district}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                <Stat label="Cases" value={String(s.cases)} />
                <Stat label="Phone" value={s.phone ?? "—"} mono />
                <Stat label="Aadhaar" value={s.aadhaar ?? "—"} mono />
              </div>
              <Button variant="ghost" size="sm" className="mt-3 gap-1.5 text-primary hover:text-primary">
                View profile <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-lg border border-white/10 bg-secondary/40 p-2">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={mono ? "truncate font-mono text-[11px]" : "truncate text-sm font-medium"}>{value}</div>
    </div>
  );
}
