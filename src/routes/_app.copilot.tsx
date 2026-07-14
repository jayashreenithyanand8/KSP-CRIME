import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Send,
  Mic,
  Globe,
  Trash2,
  Download,
  Copy,
  ChevronRight,
  MapPin,
  Car,
  Phone,
  User,
  FileText,
  ShieldCheck,
  Clock,
  Plus,
  History,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { suggestedPrompts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/copilot")({
  component: CopilotPage,
});

type AIAnswer = {
  summary: string;
  firs: { no: string; title: string; district: string }[];
  suspects: { name: string; role: string }[];
  vehicles: string[];
  phones: string[];
  locations: string[];
  timeline: { time: string; event: string }[];
  related: string[];
  confidence: number;
};

type Message =
  | { id: string; role: "user"; text: string }
  | { id: string; role: "assistant"; text: string; answer?: AIAnswer; loading?: boolean };

const SAMPLE_ANSWER: AIAnswer = {
  summary:
    "Found 12 burglary FIRs in Mysuru district over the last 30 days. Three cases cluster around Vijayanagar and Kuvempunagar between 22:00–02:00 IST, suggesting a coordinated group. Vehicle KA55MZ0912 was seen near two scenes.",
  firs: [
    { no: "FIR/2025/MYS/00119", title: "Residential burglary — Vijayanagar", district: "Mysuru" },
    { no: "FIR/2025/MYS/00121", title: "Attempted burglary — Kuvempunagar", district: "Mysuru" },
    { no: "FIR/2025/MYS/00124", title: "Shop burglary — Saraswathipuram", district: "Mysuru" },
  ],
  suspects: [
    { name: "Imran Pasha", role: "Primary suspect" },
    { name: "Naveen G.", role: "Accomplice · known associate" },
  ],
  vehicles: ["KA55MZ0912", "KA09EF7788"],
  phones: ["+91 79754 88120", "+91 63628 91002"],
  locations: ["Vijayanagar, Mysuru", "Kuvempunagar, Mysuru", "Saraswathipuram, Mysuru"],
  timeline: [
    { time: "Nov 3, 23:40", event: "First burglary reported — Vijayanagar" },
    { time: "Nov 7, 01:20", event: "Attempted break-in — Kuvempunagar" },
    { time: "Nov 12, 22:55", event: "Shop burglary — Saraswathipuram" },
    { time: "Nov 18, 14:40", event: "Cluster flagged by AI Copilot" },
  ],
  related: ["FIR/2025/MYS/00087", "FIR/2025/MAN/00051"],
  confidence: 0.91,
};

const HISTORY = [
  "Burglary cases in Mysuru",
  "Phone +91 98450 12233 links",
  "Cyber fraud > ₹5L",
  "Vehicle KA01AB1234",
  "Top offenders — BLR City",
];

function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m0",
      role: "assistant",
      text: "Namaskāra 🙏 I'm your KSP Copilot. Ask me anything about FIRs, suspects, vehicles, phones or evidence — in English or ಕನ್ನಡ.",
    },
  ]);
  const [input, setInput] = useState("");
  const [lang, setLang] = useState<"EN" | "KN">("EN");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeAnswer, setActiveAnswer] = useState<AIAnswer | null>(SAMPLE_ANSWER);

  useEffect(() => {
    const el = scrollRef.current?.querySelector("[data-viewport]") as HTMLElement | null;
    el?.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const uid = crypto.randomUUID();
    const aid = crypto.randomUUID();
    setMessages((m) => [
      ...m,
      { id: uid, role: "user", text: trimmed },
      { id: aid, role: "assistant", text: "", loading: true },
    ]);
    setInput("");
    setTimeout(() => {
      setMessages((m) =>
        m.map((msg) =>
          msg.id === aid
            ? {
                id: aid,
                role: "assistant",
                text: SAMPLE_ANSWER.summary,
                answer: SAMPLE_ANSWER,
              }
            : msg,
        ),
      );
      setActiveAnswer(SAMPLE_ANSWER);
    }, 1300);
  }

  return (
    <div className="grid h-[calc(100dvh-8rem)] grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)_320px]">
      {/* Left */}
      <aside className="hidden flex-col lg:flex">
        <Card className="glass flex h-full flex-col border-white/10 p-3">
          <Button
            className="mb-3 w-full justify-start gap-2 bg-primary shadow-lg shadow-primary/25 hover:bg-primary/90"
            onClick={() =>
              setMessages([
                {
                  id: "m0",
                  role: "assistant",
                  text: "New chat started. What would you like to investigate?",
                },
              ])
            }
          >
            <Plus className="h-4 w-4" /> New chat
          </Button>
          <div className="mb-2 flex items-center gap-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <History className="h-3.5 w-3.5" /> Recent
          </div>
          <ScrollArea className="flex-1">
            <div className="space-y-1 pr-2">
              {HISTORY.map((h, i) => (
                <button
                  key={i}
                  onClick={() => send(h)}
                  className="w-full truncate rounded-lg px-2.5 py-2 text-left text-sm text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                >
                  {h}
                </button>
              ))}
            </div>
          </ScrollArea>
          <div className="mt-3 rounded-lg border border-white/10 bg-secondary/40 p-3 text-[11px] leading-relaxed text-muted-foreground">
            <div className="mb-1 flex items-center gap-1.5 text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              <span className="font-semibold">Secured session</span>
            </div>
            All queries are audit-logged. PII is redacted before AI processing.
          </div>
        </Card>
      </aside>

      {/* Center */}
      <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/60 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 text-primary">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Investigation Copilot</div>
              <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online · GPT-4 tuned for KSP
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="gap-1.5 text-xs" onClick={() => setLang((l) => (l === "EN" ? "KN" : "EN"))}>
              <Globe className="h-3.5 w-3.5" /> {lang === "EN" ? "English" : "ಕನ್ನಡ"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs text-muted-foreground hover:text-destructive"
              onClick={() =>
                setMessages([
                  { id: "m0", role: "assistant", text: "Chat cleared. Ready when you are." },
                ])
              }
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </Button>
          </div>
        </div>

        <ScrollArea ref={scrollRef} className="flex-1">
          <div data-viewport className="mx-auto max-w-3xl space-y-6 px-4 py-6 md:px-6">
            {messages.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-lg shadow-primary/20">
                    {m.text}
                  </div>
                </div>
              ) : (
                <AssistantMessage key={m.id} message={m} onSelect={() => m.answer && setActiveAnswer(m.answer)} />
              ),
            )}
            {messages.length <= 1 && (
              <div>
                <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Suggested prompts
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {suggestedPrompts.map((p) => (
                    <button
                      key={p}
                      onClick={() => send(p)}
                      className="group flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-secondary/40 p-3 text-left text-sm transition-colors hover:border-primary/40 hover:bg-primary/10"
                    >
                      <span className="leading-snug">{p}</span>
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Composer */}
        <div className="border-t border-white/10 p-3">
          <div className="relative rounded-2xl border border-white/10 bg-secondary/50 focus-within:border-primary/50">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={2}
              placeholder="Ask about an FIR, suspect, vehicle or phone number…"
              className="max-h-40 min-h-[52px] resize-none border-0 bg-transparent px-4 py-3 pr-28 text-sm shadow-none focus-visible:ring-0"
            />
            <div className="absolute bottom-2 right-2 flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => toast("Voice input coming soon")}
                aria-label="Voice input"
              >
                <Mic className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                className="h-8 w-8 bg-primary shadow-lg shadow-primary/30 hover:bg-primary/90"
                onClick={() => send(input)}
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between px-1 text-[10.5px] text-muted-foreground">
            <span>Press Enter to send · Shift+Enter for newline</span>
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-success" /> Encrypted &amp; audit-logged</span>
          </div>
        </div>
      </section>

      {/* Right context */}
      <aside className="hidden overflow-hidden lg:block">
        <Card className="glass flex h-full flex-col border-white/10">
          <div className="border-b border-white/10 p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Investigation context
            </div>
            <div className="mt-1 text-sm font-semibold">Burglary cluster · Mysuru</div>
          </div>
          <ScrollArea className="flex-1">
            {activeAnswer ? (
              <div className="space-y-4 p-4">
                <ConfidenceBlock value={activeAnswer.confidence} />
                <ContextGroup icon={FileText} title="FIR references">
                  {activeAnswer.firs.map((f) => (
                    <div key={f.no} className="rounded-lg border border-white/10 bg-secondary/40 p-2.5">
                      <div className="font-mono text-[10.5px] text-muted-foreground">{f.no}</div>
                      <div className="mt-0.5 text-xs font-medium">{f.title}</div>
                    </div>
                  ))}
                </ContextGroup>
                <ContextGroup icon={User} title="Suspects">
                  {activeAnswer.suspects.map((s) => (
                    <div key={s.name} className="flex items-center justify-between rounded-lg border border-white/10 bg-secondary/40 p-2.5">
                      <div>
                        <div className="text-xs font-medium">{s.name}</div>
                        <div className="text-[10.5px] text-muted-foreground">{s.role}</div>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                  ))}
                </ContextGroup>
                <ContextGroup icon={Car} title="Vehicles">
                  <div className="flex flex-wrap gap-1.5">
                    {activeAnswer.vehicles.map((v) => (
                      <Badge key={v} variant="outline" className="border-warning/40 bg-warning/10 font-mono text-warning">
                        {v}
                      </Badge>
                    ))}
                  </div>
                </ContextGroup>
                <ContextGroup icon={Phone} title="Phones">
                  <div className="flex flex-wrap gap-1.5">
                    {activeAnswer.phones.map((p) => (
                      <Badge key={p} variant="outline" className="border-info/40 bg-info/10 font-mono text-info">
                        {p}
                      </Badge>
                    ))}
                  </div>
                </ContextGroup>
                <ContextGroup icon={MapPin} title="Locations">
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {activeAnswer.locations.map((l) => (
                      <li key={l} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-emerald-400" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </ContextGroup>
                <ContextGroup icon={Clock} title="Timeline">
                  <ol className="relative space-y-2 border-l border-white/10 pl-3">
                    {activeAnswer.timeline.map((t, i) => (
                      <li key={i} className="relative">
                        <span className="absolute -left-[15px] top-1.5 h-2 w-2 rounded-full bg-primary" />
                        <div className="text-[11px] font-mono text-muted-foreground">{t.time}</div>
                        <div className="text-xs">{t.event}</div>
                      </li>
                    ))}
                  </ol>
                </ContextGroup>
              </div>
            ) : (
              <div className="p-6 text-center text-xs text-muted-foreground">
                Ask a question to populate investigation context.
              </div>
            )}
          </ScrollArea>
        </Card>
      </aside>
    </div>
  );
}

function AssistantMessage({ message, onSelect }: { message: Message; onSelect: () => void }) {
  if (message.role !== "assistant") return null;
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary ring-1 ring-primary/30">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1 space-y-3">
        {message.loading ? (
          <TypingIndicator />
        ) : (
          <>
            <div className="rounded-2xl rounded-tl-md border border-white/10 bg-secondary/50 px-4 py-3 text-sm leading-relaxed">
              {message.text}
            </div>
            {message.answer && (
              <AnswerCard answer={message.answer} onSelect={onSelect} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-md border border-white/10 bg-secondary/60 px-4 py-3">
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-primary" />
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-primary" style={{ animationDelay: "0.15s" }} />
      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-primary" style={{ animationDelay: "0.3s" }} />
      <span className="ml-2 text-xs text-muted-foreground">Analyzing FIRs, suspects and evidence…</span>
    </div>
  );
}

function AnswerCard({ answer, onSelect }: { answer: AIAnswer; onSelect: () => void }) {
  return (
    <Card className="border-primary/25 bg-gradient-to-br from-primary/10 via-card/60 to-card/80 shadow-xl shadow-primary/10">
      <CardContent className="space-y-4 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/20 text-primary hover:bg-primary/20">AI Analysis</Badge>
            <span className="text-[11px] text-muted-foreground">4 sources · 12 FIRs matched</span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => {
                navigator.clipboard?.writeText(answer.summary);
                toast.success("Copied to clipboard");
              }}
              aria-label="Copy"
            >
              <Copy className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => toast.success("PDF export queued")}
              aria-label="Download PDF"
            >
              <Download className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <MiniStat icon={FileText} label="FIRs" value={String(answer.firs.length)} tone="primary" />
          <MiniStat icon={User} label="Suspects" value={String(answer.suspects.length)} tone="danger" />
          <MiniStat icon={Car} label="Vehicles" value={String(answer.vehicles.length)} tone="warning" />
          <MiniStat icon={Phone} label="Phones" value={String(answer.phones.length)} tone="info" />
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-secondary/50 p-3">
          <div className="flex-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Confidence score
            </div>
            <Progress value={answer.confidence * 100} className="mt-1.5 h-2" />
          </div>
          <div className="text-lg font-semibold tabular-nums text-primary">
            {Math.round(answer.confidence * 100)}%
          </div>
        </div>

        <Button variant="secondary" size="sm" className="w-full gap-2" onClick={onSelect}>
          Open in investigation context <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </CardContent>
    </Card>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone: "primary" | "danger" | "warning" | "info";
}) {
  const map = {
    primary: "bg-primary/15 text-primary",
    danger: "bg-destructive/15 text-destructive",
    warning: "bg-warning/15 text-warning",
    info: "bg-info/15 text-info",
  } as const;
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-secondary/40 p-3">
      <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", map[tone])}>
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-lg font-semibold leading-none tabular-nums">{value}</div>
        <div className="mt-0.5 text-[11px] text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

function ConfidenceBlock({ value }: { value: number }) {
  return (
    <div className="rounded-xl border border-primary/25 bg-primary/10 p-3">
      <div className="flex items-center justify-between">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
          Overall confidence
        </div>
        <div className="text-lg font-semibold tabular-nums text-primary">
          {Math.round(value * 100)}%
        </div>
      </div>
      <Progress value={value * 100} className="mt-2 h-1.5" />
    </div>
  );
}

function ContextGroup({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" /> {title}
      </div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}
