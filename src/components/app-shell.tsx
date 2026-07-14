import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Sparkles,
  FolderSearch,
  Search,
  FileText,
  Share2,
  BarChart3,
  Settings,
  Bell,
  Globe,
  ChevronsLeft,
  ChevronsRight,
  LogOut,
  ShieldCheck,
  Command,
} from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { notifications } from "@/lib/mock-data";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/copilot", label: "AI Copilot", icon: Sparkles, badge: "NEW" },
  { to: "/investigations", label: "Investigations", icon: FolderSearch },
  { to: "/search", label: "Crime Search", icon: Search },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/graph", label: "Knowledge Graph", icon: Share2 },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [lang, setLang] = useState<"EN" | "KN">("EN");
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const unread = notifications.filter((n) => n.unread).length;

  return (
    <div className="flex min-h-dvh w-full gradient-radial-blue">
      {/* Sidebar */}
      <aside
        className={cn(
          "sticky top-0 z-30 flex h-dvh flex-col border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl transition-[width] duration-300",
          collapsed ? "w-[76px]" : "w-[248px]",
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          {!collapsed ? (
            <BrandLogo />
          ) : (
            <BrandLogo size={32} className="[&>div:last-child]:hidden" />
          )}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="hidden rounded-md p-1.5 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground lg:inline-flex"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronsRight className="h-4 w-4" /> : <ChevronsLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {nav.map((item) => {
            const active =
              pathname === item.to ||
              (item.to !== "/dashboard" && pathname.startsWith(item.to));
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/15 text-foreground ring-1 ring-primary/30"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
                )}
                <Icon className={cn("h-[18px] w-[18px] shrink-0", active && "text-primary")} />
                {!collapsed && (
                  <>
                    <span className="truncate">{item.label}</span>
                    {"badge" in item && item.badge && (
                      <Badge
                        variant="outline"
                        className="ml-auto border-primary/40 bg-primary/10 px-1.5 py-0 text-[10px] font-semibold tracking-wider text-primary"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg bg-sidebar-accent/40 p-2",
              collapsed && "justify-center",
            )}
          >
            <Avatar className="h-8 w-8 ring-1 ring-white/10">
              <AvatarFallback className="bg-primary/20 text-primary">RK</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="min-w-0 flex-1 leading-tight">
                <div className="truncate text-xs font-semibold">Insp. R. Kavitha</div>
                <div className="truncate text-[10.5px] text-muted-foreground">
                  Bengaluru City · Investigator
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border/60 bg-background/70 px-4 backdrop-blur-xl md:px-6">
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search FIRs, suspects, vehicles, phones…"
              className="h-10 border-white/10 bg-secondary/50 pl-9 pr-16 text-sm placeholder:text-muted-foreground/70"
            />
            <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded border border-white/10 bg-background/60 px-1.5 py-0.5 text-[10px] text-muted-foreground md:inline-flex">
              <Command className="h-3 w-3" /> K
            </kbd>
          </div>

          <div className="flex-1 md:hidden" />

          <div className="ml-auto flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setLang((l) => (l === "EN" ? "KN" : "EN"))}
            >
              <Globe className="h-4 w-4" />
              {lang === "EN" ? "English" : "ಕನ್ನಡ"}
            </Button>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-[18px] w-[18px]" />
                  {unread > 0 && (
                    <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
                      {unread}
                    </span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-80 p-0">
                <div className="flex items-center justify-between border-b border-border p-3">
                  <span className="text-sm font-semibold">Notifications</span>
                  <Badge variant="outline" className="text-[10px]">{unread} unread</Badge>
                </div>
                <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                  {notifications.map((n) => (
                    <li key={n.id} className="flex gap-3 p-3 text-sm hover:bg-accent/40">
                      <span
                        className={cn(
                          "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                          n.unread ? "bg-primary" : "bg-muted-foreground/40",
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between gap-2">
                          <div className="truncate font-medium">{n.title}</div>
                          <div className="shrink-0 text-[11px] text-muted-foreground">{n.time}</div>
                        </div>
                        <div className="line-clamp-2 text-xs text-muted-foreground">{n.body}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="ml-1 flex items-center gap-2 rounded-full p-1 pr-3 hover:bg-accent/50">
                  <Avatar className="h-8 w-8 ring-1 ring-white/10">
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">RK</AvatarFallback>
                  </Avatar>
                  <span className="hidden text-xs font-medium sm:block">R. Kavitha</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="text-sm font-semibold">Insp. R. Kavitha</div>
                  <div className="text-[11px] font-normal text-muted-foreground">
                    r.kavitha@ksp.gov.in
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate({ to: "/settings" })}>
                  <ShieldCheck className="mr-2 h-4 w-4" /> Security & Access
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ to: "/settings" })}>
                  <Settings className="mr-2 h-4 w-4" /> Preferences
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive"
                  onClick={() => navigate({ to: "/" })}
                >
                  <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
