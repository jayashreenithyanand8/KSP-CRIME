import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff, Lock, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BrandLogo } from "@/components/brand-logo";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("r.kavitha");
  const [password, setPassword] = useState("••••••••");
  const [role, setRole] = useState("investigator");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!username || !password) {
      toast.error("Please enter your credentials");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast.success("Signed in securely");
      navigate({ to: "/dashboard" });
    }, 700);
  }

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden gradient-radial-blue px-4 py-10">
      {/* Ambient grid */}
      <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-card/60 shadow-2xl shadow-primary/10 backdrop-blur-xl lg:grid-cols-2">
        {/* Left brand panel */}
        <div className="relative hidden flex-col justify-between border-r border-white/10 bg-gradient-to-br from-primary/25 via-card/60 to-card/80 p-10 lg:flex">
          <BrandLogo size={44} />
          <div>
            <h1 className="text-3xl font-semibold leading-tight text-foreground">
              AI Investigation Copilot
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Search FIRs in natural language, map criminal networks, extract evidence from
              documents, and accelerate case resolution across Karnataka.
            </p>
            <ul className="mt-6 space-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> End-to-end encrypted, government
                grade authentication
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Multilingual — English &amp; ಕನ್ನಡ
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> Audit-logged, role-based access
              </li>
            </ul>
          </div>
          <div className="text-[11px] text-muted-foreground/70">
            Karnataka State Police · Restricted Access · Authorized Personnel Only
          </div>
        </div>

        {/* Right form */}
        <div className="flex flex-col justify-center p-8 md:p-12">
          <div className="mb-8 lg:hidden">
            <BrandLogo />
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Sign in</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Use your KSP officer credentials to continue.
            </p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={submit}>
            <div className="space-y-2">
              <Label htmlFor="username" className="text-xs uppercase tracking-wider text-muted-foreground">
                Username / Officer ID
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-11 border-white/10 bg-secondary/40 pl-9"
                  placeholder="e.g. r.kavitha"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs uppercase tracking-wider text-muted-foreground">
                Password
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 border-white/10 bg-secondary/40 px-9"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                Role
              </Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="h-11 border-white/10 bg-secondary/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="investigator">Investigator</SelectItem>
                  <SelectItem value="officer">Officer</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="h-11 w-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90"
              disabled={loading}
            >
              {loading ? "Authenticating…" : "Secure sign in"}
            </Button>

            <div className="flex items-center justify-between text-xs">
              <button type="button" className="text-muted-foreground hover:text-foreground">
                Forgot password?
              </button>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-success" /> Session secured
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
