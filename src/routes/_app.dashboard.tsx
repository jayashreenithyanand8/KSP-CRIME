import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Files,
  Activity,
  AlertTriangle,
  Sparkles,
  Clock,
  ArrowUpRight,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Bot,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  aiRecommendations,
  crimeTrend,
  districtHeat,
  firs,
  kpis,
  recentActivities,
} from "@/lib/mock-data";
import { PriorityBadge, StatusBadge } from "@/components/priority-badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

const kpiCards = [
  { key: "totalFirs", label: "Total FIRs", value: kpis.totalFirs, delta: 4.2, icon: Files, trend: "up" as const },
  { key: "active", label: "Active Investigations", value: kpis.activeInvestigations, delta: 2.1, icon: Activity, trend: "up" as const },
  { key: "high", label: "High Priority Cases", value: kpis.highPriority, delta: -3.4, icon: AlertTriangle, trend: "down" as const, tone: "warning" as const },
  { key: "ai", label: "AI Alerts", value: kpis.aiAlerts, delta: 12.5, icon: Sparkles, trend: "up" as const, tone: "primary" as const },
  { key: "pending", label: "Pending Investigations", value: kpis.pending, delta: -1.2, icon: Clock, trend: "down" as const },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Command Center"
        title="Good afternoon, Insp. Kavitha"
        description="Here's your operational overview across Karnataka — updated 2 minutes ago."
        actions={
          <Link to="/copilot">
            <Button className="gap-2 bg-primary shadow-lg shadow-primary/25 hover:bg-primary/90">
              <Sparkles className="h-4 w-4" /> Ask Copilot
            </Button>
          </Link>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {kpiCards.map((k) => {
          const Icon = k.icon;
          const positive = k.trend === "up";
          return (
            <Card key={k.key} className="glass overflow-hidden border-white/10">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-lg",
                      k.tone === "primary" && "bg-primary/15 text-primary",
                      k.tone === "warning" && "bg-warning/15 text-warning",
                      !k.tone && "bg-secondary text-muted-foreground",
                    )}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-[11px] font-semibold",
                      positive ? "text-success" : "text-destructive",
                    )}
                  >
                    {positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {Math.abs(k.delta)}%
                  </span>
                </div>
                <div className="mt-4">
                  <div className="text-2xl font-semibold tracking-tight tabular-nums">
                    {k.value.toLocaleString("en-IN")}
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{k.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Chart + Heatmap */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass border-white/10 lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle className="text-base">Crime trend</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                Reported vs. solved cases, statewide · Last 12 months
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" />Reported</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400" />Solved</span>
            </div>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[280px] w-full">
              <ResponsiveContainer>
                <AreaChart data={crimeTrend}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 10,
                      fontSize: 12,
                    }}
                  />
                  <Area type="monotone" dataKey="cases" stroke="#2563EB" strokeWidth={2} fill="url(#g1)" />
                  <Area type="monotone" dataKey="solved" stroke="#10b981" strokeWidth={2} fill="url(#g2)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle className="text-base">District heatmap</CardTitle>
            <p className="text-xs text-muted-foreground">Crime intensity across Karnataka</p>
          </CardHeader>
          <CardContent>
            <DistrictHeatmap />
            <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Low</span>
              <div className="mx-3 h-1.5 flex-1 rounded-full bg-gradient-to-r from-blue-500/30 via-amber-400/70 to-red-500" />
              <span>High</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent investigations + AI + Activity */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass border-white/10 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Recent investigations</CardTitle>
            <Link to="/investigations" className="text-xs font-medium text-primary hover:underline">
              View all <ArrowRight className="ml-0.5 inline h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/70">
              {firs.slice(0, 5).map((f) => (
                <Link
                  key={f.id}
                  to="/investigations/$id"
                  params={{ id: f.id }}
                  className="grid grid-cols-[1fr_auto] items-center gap-3 px-6 py-3.5 transition-colors hover:bg-accent/40"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                      {f.firNo}
                      <span className="text-muted-foreground/50">·</span>
                      <span className="truncate">{f.station}</span>
                    </div>
                    <div className="mt-0.5 truncate text-sm font-medium">{f.title}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <PriorityBadge priority={f.priority} />
                    <StatusBadge value={f.status} />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-primary/20 bg-gradient-to-br from-primary/10 via-card/60 to-card/80">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <CardTitle className="text-base">AI recommendations</CardTitle>
              <p className="text-[11px] text-muted-foreground">Prioritized by confidence</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {aiRecommendations.map((r) => (
              <div key={r.id} className="rounded-xl border border-white/10 bg-card/60 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-medium leading-snug">{r.title}</div>
                  <PriorityBadge priority={r.priority} />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{r.detail}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Progress value={r.confidence * 100} className="h-1.5" />
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {Math.round(r.confidence * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="glass border-white/10">
        <CardHeader>
          <CardTitle className="text-base">Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="relative space-y-4 border-l border-border/70 pl-5">
            {recentActivities.map((a) => (
              <li key={a.id} className="relative">
                <span className="absolute -left-[26px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 ring-2 ring-background">
                  <ArrowUpRight className="h-2.5 w-2.5 text-primary" />
                </span>
                <div className="flex flex-wrap items-center gap-x-2 text-sm">
                  <span className="font-medium">{a.text}</span>
                  <span className="text-xs text-muted-foreground">by {a.actor}</span>
                </div>
                <div className="text-[11px] text-muted-foreground">{a.time}</div>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}

function DistrictHeatmap() {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-secondary/60 to-secondary/20">
      {/* Karnataka stylized outline */}
      <svg viewBox="0 0 100 125" className="absolute inset-0 h-full w-full opacity-30">
        <path
          d="M28 8 L60 6 L74 14 L82 28 L78 42 L84 56 L80 72 L70 82 L74 96 L64 110 L48 116 L34 108 L26 92 L18 78 L14 60 L18 44 L14 30 Z"
          fill="none"
          stroke="rgba(148,163,184,0.5)"
          strokeWidth="0.5"
          strokeDasharray="1.5 1"
        />
      </svg>
      {districtHeat.map((d) => (
        <div
          key={d.name}
          className="group absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${d.x}%`, top: `${d.y}%` }}
        >
          <span
            className="block rounded-full"
            style={{
              width: `${18 + d.intensity * 32}px`,
              height: `${18 + d.intensity * 32}px`,
              background: `radial-gradient(circle, rgba(239,68,68,${0.15 + d.intensity * 0.55}) 0%, rgba(239,68,68,0) 70%)`,
            }}
          />
          <span
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-400 ring-2 ring-red-500/40"
            aria-hidden
          />
          <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-popover px-1.5 py-0.5 text-[10px] opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
            {d.name}
          </span>
        </div>
      ))}
    </div>
  );
}
