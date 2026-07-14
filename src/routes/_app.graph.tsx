import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ZoomIn, ZoomOut, Maximize2, Search, User, Car, Phone, MapPin, Landmark, FileText, Users as UsersIcon } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { graphEdges, graphNodes, nodeColors } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/graph")({
  component: GraphPage,
});

const LEGEND: { type: string; icon: React.ComponentType<{ className?: string }>; label: string }[] = [
  { type: "suspect", icon: User, label: "Suspect" },
  { type: "vehicle", icon: Car, label: "Vehicle" },
  { type: "phone", icon: Phone, label: "Phone" },
  { type: "address", icon: MapPin, label: "Address" },
  { type: "bank", icon: Landmark, label: "Bank a/c" },
  { type: "crime", icon: FileText, label: "Crime" },
  { type: "victim", icon: UsersIcon, label: "Victim" },
];

function GraphPage() {
  const [zoom, setZoom] = useState(1);
  const [selected, setSelected] = useState<string | null>("s1");
  const [q, setQ] = useState("");

  const highlighted = useMemo(() => {
    if (!selected) return new Set<string>();
    const set = new Set<string>([selected]);
    graphEdges.forEach((e) => {
      if (e.from === selected) set.add(e.to);
      if (e.to === selected) set.add(e.from);
    });
    return set;
  }, [selected]);

  const filteredNodes = graphNodes.filter((n) =>
    !q ? true : n.label.toLowerCase().includes(q.toLowerCase()),
  );

  const selectedNode = graphNodes.find((n) => n.id === selected) ?? null;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Criminal network"
        title="Knowledge Graph"
        description="Interactive graph of suspects, vehicles, phones, addresses and crimes. Click a node to focus."
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="glass overflow-hidden border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 p-3">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search nodes…"
                className="h-9 border-white/10 bg-secondary/40 pl-8 text-xs"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {LEGEND.map((l) => (
                <span key={l.type} className="flex items-center gap-1 rounded-md border border-white/10 bg-secondary/40 px-2 py-1 text-[10.5px]">
                  <span className="h-2 w-2 rounded-full" style={{ background: nodeColors[l.type] }} />
                  {l.label}
                </span>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-1">
              <Button size="icon" variant="ghost" onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}><ZoomOut className="h-4 w-4" /></Button>
              <span className="w-10 text-center text-[11px] tabular-nums text-muted-foreground">{Math.round(zoom * 100)}%</span>
              <Button size="icon" variant="ghost" onClick={() => setZoom((z) => Math.min(2, z + 0.1))}><ZoomIn className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" onClick={() => setZoom(1)}><Maximize2 className="h-4 w-4" /></Button>
            </div>
          </div>

          <div className="relative h-[560px] overflow-hidden bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08),transparent_60%)]">
            {/* Grid */}
            <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:32px_32px]" />

            <svg
              viewBox="0 0 1000 560"
              className="absolute inset-0 h-full w-full"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}
            >
              {graphEdges.map((e, i) => {
                const from = graphNodes.find((n) => n.id === e.from)!;
                const to = graphNodes.find((n) => n.id === e.to)!;
                const active = selected && (e.from === selected || e.to === selected);
                return (
                  <g key={i}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={active ? "#60a5fa" : "rgba(148,163,184,0.35)"}
                      strokeWidth={active ? 2 : 1}
                      strokeDasharray={active ? undefined : "4 4"}
                    />
                    {active && (
                      <text
                        x={(from.x + to.x) / 2}
                        y={(from.y + to.y) / 2 - 4}
                        textAnchor="middle"
                        fontSize="10"
                        fill="#93c5fd"
                        className="font-mono"
                      >
                        {e.label}
                      </text>
                    )}
                  </g>
                );
              })}
              {filteredNodes.map((n) => {
                const isSel = n.id === selected;
                const dim = selected && !highlighted.has(n.id);
                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x}, ${n.y})`}
                    className="cursor-pointer"
                    opacity={dim ? 0.25 : 1}
                    onClick={() => setSelected(n.id)}
                  >
                    <circle
                      r={isSel ? 22 : 16}
                      fill={nodeColors[n.type]}
                      fillOpacity={0.2}
                      stroke={nodeColors[n.type]}
                      strokeWidth={isSel ? 2.5 : 1.5}
                    />
                    <circle r={5} fill={nodeColors[n.type]} />
                    <text y={isSel ? 38 : 32} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.9)" className="font-medium">
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </Card>

        <Card className="glass border-white/10">
          <CardContent className="p-4">
            {selectedNode ? (
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Selected node
                  </div>
                  <div className="mt-1 flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
                      style={{ background: nodeColors[selectedNode.type] }}
                    >
                      {(() => {
                        const L = LEGEND.find((l) => l.type === selectedNode.type);
                        const Icon = L?.icon ?? User;
                        return <Icon className="h-5 w-5" />;
                      })()}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{selectedNode.label}</div>
                      <div className="text-[11px] capitalize text-muted-foreground">{selectedNode.type}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Connections
                  </div>
                  <div className="space-y-1.5">
                    {graphEdges
                      .filter((e) => e.from === selectedNode.id || e.to === selectedNode.id)
                      .map((e, i) => {
                        const otherId = e.from === selectedNode.id ? e.to : e.from;
                        const other = graphNodes.find((n) => n.id === otherId)!;
                        return (
                          <button
                            key={i}
                            onClick={() => setSelected(otherId)}
                            className="flex w-full items-center gap-3 rounded-lg border border-white/10 bg-secondary/40 p-2.5 text-left hover:border-primary/40"
                          >
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ background: nodeColors[other.type] }}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-medium">{other.label}</div>
                              <div className="text-[10.5px] capitalize text-muted-foreground">{other.type}</div>
                            </div>
                            <Badge variant="outline" className="border-white/10 bg-background/40 text-[10px]">
                              {e.label}
                            </Badge>
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className={cn("rounded-xl border border-primary/25 bg-primary/10 p-3")}>
                  <div className="mb-1 text-[10.5px] font-semibold uppercase tracking-wider text-primary">
                    AI insight
                  </div>
                  <p className="text-xs leading-relaxed">
                    This node is central to a burglary cluster. Cross-referenced in 3 FIRs
                    across HSR Layout and Koramangala with an 88% likelihood of coordinated activity.
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center text-sm text-muted-foreground">Select a node to inspect</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
