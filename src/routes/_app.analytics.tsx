import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Sparkles, TrendingUp, AlertTriangle, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { crimeTrend, crimeTypeDistribution, districtStats } from "@/lib/mock-data";

export const Route = createFileRoute("/_app/analytics")({
  component: AnalyticsPage,
});

const PIE_COLORS = ["#2563EB", "#22d3ee", "#10b981", "#f59e0b", "#ef4444", "#a855f7", "#ec4899"];

const REPEAT_OFFENDERS = [
  { name: "Ravi Shankar", cases: 7, district: "BLR City", trend: "+2" },
  { name: "Deepak Reddy", cases: 5, district: "BLR City", trend: "+1" },
  { name: "Imran Pasha", cases: 4, district: "Mysuru", trend: "0" },
  { name: "Basavaraj K.", cases: 3, district: "Hubballi", trend: "-1" },
];

const AI_INSIGHTS = [
  {
    title: "Cyber fraud is rising 18% MoM in Mysuru",
    detail: "Concentrated around UPI phishing patterns targeting senior citizens.",
  },
  {
    title: "Vehicle theft dips 6% statewide",
    detail: "Attributed to improved ANPR coverage in Tier-1 cities.",
  },
  {
    title: "3 repeat suspect networks detected",
    detail: "Cross-referenced across 21 FIRs — recommend graph review.",
  },
];

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Insights"
        title="Analytics"
        description="Statewide crime intelligence, trends and AI-generated insights."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass border-white/10 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Monthly trends</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[280px] w-full">
              <ResponsiveContainer>
                <LineChart data={crimeTrend}>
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
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="cases" stroke="#2563EB" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="solved" stroke="#10b981" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle className="text-base">Crime type distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={crimeTypeDistribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={90}
                    stroke="rgba(15,23,42,0.9)"
                    strokeWidth={2}
                  >
                    {crimeTypeDistribution.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 10,
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1 text-[11px]">
              {crimeTypeDistribution.map((c, i) => (
                <div key={c.name} className="flex items-center gap-1.5 text-muted-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  <span className="truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glass border-white/10 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">District statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer>
                <BarChart data={districtStats} margin={{ left: -10 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="district" stroke="rgba(255,255,255,0.4)" fontSize={10} tickLine={false} axisLine={false} interval={0} angle={-15} height={60} textAnchor="end" />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15,23,42,0.95)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 10,
                      fontSize: 12,
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="cases" fill="#2563EB" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="solved" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="glass border-white/10">
          <CardHeader className="flex flex-row items-center gap-2 space-y-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
              <Users className="h-4 w-4" />
            </div>
            <CardTitle className="text-base">Repeat offenders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {REPEAT_OFFENDERS.map((r) => (
              <div key={r.name} className="flex items-center justify-between rounded-lg border border-white/10 bg-secondary/40 p-3">
                <div>
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-[11px] text-muted-foreground">{r.district}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold tabular-nums">{r.cases} cases</div>
                  <div className="text-[10.5px] text-muted-foreground">{r.trend} MoM</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="glass border-primary/25 bg-gradient-to-br from-primary/10 via-card/60 to-card/80">
        <CardHeader className="flex flex-row items-center gap-2 space-y-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <Sparkles className="h-4 w-4" />
          </div>
          <CardTitle className="text-base">AI insights</CardTitle>
          <Badge variant="outline" className="ml-2 border-primary/40 bg-primary/10 text-primary">Generated 5m ago</Badge>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {AI_INSIGHTS.map((i, idx) => (
            <div key={idx} className="rounded-xl border border-white/10 bg-card/70 p-4">
              <div className="flex items-center gap-2">
                {idx === 0 && <TrendingUp className="h-4 w-4 text-warning" />}
                {idx === 1 && <TrendingUp className="h-4 w-4 rotate-180 text-success" />}
                {idx === 2 && <AlertTriangle className="h-4 w-4 text-destructive" />}
                <div className="text-sm font-semibold">{i.title}</div>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">{i.detail}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
