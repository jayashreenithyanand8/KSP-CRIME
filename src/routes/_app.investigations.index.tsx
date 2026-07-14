import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Filter, Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { firs } from "@/lib/mock-data";
import { PriorityBadge, StatusBadge } from "@/components/priority-badge";
import { format } from "date-fns";

export const Route = createFileRoute("/_app/investigations/")({
  component: InvestigationsPage,
});

function InvestigationsPage() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");
  const navigate = useNavigate();

  const rows = useMemo(() => {
    return firs.filter((f) => {
      if (tab !== "all" && f.status !== tab) return false;
      if (!q) return true;
      const t = q.toLowerCase();
      return (
        f.firNo.toLowerCase().includes(t) ||
        f.title.toLowerCase().includes(t) ||
        f.district.toLowerCase().includes(t) ||
        f.io.toLowerCase().includes(t)
      );
    });
  }, [q, tab]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Case management"
        title="Investigations"
        description="All active, pending and closed investigations across Karnataka."
        actions={
          <>
            <Button variant="outline" className="gap-2"><Filter className="h-4 w-4" /> Filters</Button>
            <Button className="gap-2 bg-primary shadow-lg shadow-primary/25 hover:bg-primary/90">
              <Plus className="h-4 w-4" /> New FIR
            </Button>
          </>
        }
      />

      <Card className="glass border-white/10">
        <div className="flex flex-col gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search FIR, title, district, IO…"
              className="h-10 border-white/10 bg-secondary/40 pl-9"
            />
          </div>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="bg-secondary/40">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="open">Open</TabsTrigger>
              <TabsTrigger value="investigating">Investigating</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="closed">Closed</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead>FIR No.</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>District · Station</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>IO</TableHead>
                <TableHead>Reported</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((f) => (
                <TableRow
                  key={f.id}
                  className="cursor-pointer border-white/5 hover:bg-accent/40"
                  onClick={() => navigate({ to: "/investigations/$id", params: { id: f.id } })}
                >
                  <TableCell className="font-mono text-xs text-muted-foreground">{f.firNo}</TableCell>
                  <TableCell className="font-medium">{f.title}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {f.district} · {f.station}
                  </TableCell>
                  <TableCell className="text-sm">{f.crimeType}</TableCell>
                  <TableCell className="text-sm">{f.io}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {format(new Date(f.reportedAt), "d MMM yy · HH:mm")}
                  </TableCell>
                  <TableCell><PriorityBadge priority={f.priority} /></TableCell>
                  <TableCell><StatusBadge value={f.status} /></TableCell>
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="py-12 text-center text-sm text-muted-foreground">
                    No investigations match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
