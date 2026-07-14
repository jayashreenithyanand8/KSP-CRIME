import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const map = {
  low: "border-muted-foreground/30 bg-muted/40 text-muted-foreground",
  medium: "border-info/40 bg-info/10 text-info",
  high: "border-warning/40 bg-warning/10 text-warning",
  critical: "border-destructive/50 bg-destructive/15 text-destructive",
} as const;

export function PriorityBadge({ priority }: { priority: keyof typeof map }) {
  return (
    <Badge variant="outline" className={cn("h-5 gap-1 px-2 text-[10.5px] font-semibold uppercase tracking-wider", map[priority])}>
      <span className={cn("h-1.5 w-1.5 rounded-full",
        priority === "low" && "bg-muted-foreground",
        priority === "medium" && "bg-info",
        priority === "high" && "bg-warning",
        priority === "critical" && "bg-destructive animate-pulse"
      )} />
      {priority}
    </Badge>
  );
}

const status = {
  open: "border-info/40 bg-info/10 text-info",
  investigating: "border-primary/40 bg-primary/10 text-primary",
  pending: "border-warning/40 bg-warning/10 text-warning",
  closed: "border-success/40 bg-success/10 text-success",
  wanted: "border-destructive/50 bg-destructive/15 text-destructive",
  arrested: "border-success/40 bg-success/10 text-success",
  bail: "border-warning/40 bg-warning/10 text-warning",
  cleared: "border-muted-foreground/30 bg-muted/40 text-muted-foreground",
} as const;

export function StatusBadge({ value }: { value: keyof typeof status }) {
  return (
    <Badge variant="outline" className={cn("h-5 px-2 text-[10.5px] font-semibold uppercase tracking-wider", status[value])}>
      {value}
    </Badge>
  );
}
