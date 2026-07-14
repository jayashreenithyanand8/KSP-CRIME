import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, Globe, Lock, Palette, ShieldCheck, User } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const [notifications, setNotifications] = useState({
    ai: true,
    firAssignments: true,
    critical: true,
    weekly: false,
  });

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Preferences" title="Settings" description="Manage your account, theme, language, notifications and security." />

      <Tabs defaultValue="profile" className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)]">
        <TabsList className="flex h-auto flex-col items-stretch bg-secondary/30 p-1.5">
          <TabItem value="profile" icon={User}>Profile</TabItem>
          <TabItem value="theme" icon={Palette}>Theme</TabItem>
          <TabItem value="language" icon={Globe}>Language</TabItem>
          <TabItem value="notifications" icon={Bell}>Notifications</TabItem>
          <TabItem value="security" icon={Lock}>Security</TabItem>
        </TabsList>

        <div>
          <TabsContent value="profile" className="mt-0">
            <Card className="glass border-white/10">
              <CardHeader><CardTitle className="text-base">Profile</CardTitle></CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" defaultValue="R. Kavitha" />
                <Field label="Officer ID" defaultValue="KSP-BLR-11482" />
                <Field label="Rank" defaultValue="Inspector" />
                <Field label="Email" defaultValue="r.kavitha@ksp.gov.in" />
                <Field label="Phone" defaultValue="+91 98450 00112" />
                <Field label="Station" defaultValue="HSR Layout PS · Bengaluru City" />
                <div className="col-span-full flex justify-end">
                  <Button className="bg-primary hover:bg-primary/90" onClick={() => toast.success("Profile saved")}>Save changes</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="theme" className="mt-0">
            <Card className="glass border-white/10">
              <CardHeader><CardTitle className="text-base">Appearance</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  {["Dark", "Midnight", "System"].map((t, i) => (
                    <button key={t} className={`rounded-xl border p-3 text-left ${i === 0 ? "border-primary bg-primary/10" : "border-white/10 bg-secondary/40 hover:border-white/20"}`}>
                      <div className="mb-3 h-16 rounded-md bg-gradient-to-br from-slate-900 to-slate-700 ring-1 ring-white/10" />
                      <div className="text-sm font-medium">{t}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {i === 0 ? "Currently active" : "Preview"}
                      </div>
                    </button>
                  ))}
                </div>
                <ToggleRow
                  title="High contrast"
                  description="Increase contrast for critical UI elements"
                  defaultChecked={false}
                />
                <ToggleRow
                  title="Reduced motion"
                  description="Minimize animations across the app"
                  defaultChecked={false}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="language" className="mt-0">
            <Card className="glass border-white/10">
              <CardHeader><CardTitle className="text-base">Language &amp; region</CardTitle></CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground">Interface language</Label>
                  <Select defaultValue="en">
                    <SelectTrigger className="mt-1 h-10 border-white/10 bg-secondary/40"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="kn">ಕನ್ನಡ (Kannada)</SelectItem>
                      <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground">AI response language</Label>
                  <Select defaultValue="auto">
                    <SelectTrigger className="mt-1 h-10 border-white/10 bg-secondary/40"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto-detect</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-0">
            <Card className="glass border-white/10">
              <CardHeader><CardTitle className="text-base">Notifications</CardTitle></CardHeader>
              <CardContent className="divide-y divide-border/70">
                <ToggleRow
                  title="AI alerts"
                  description="Copilot flags patterns, clusters and anomalies"
                  checked={notifications.ai}
                  onCheckedChange={(v) => setNotifications({ ...notifications, ai: v })}
                />
                <ToggleRow
                  title="FIR assignments"
                  description="When a new FIR is assigned to you"
                  checked={notifications.firAssignments}
                  onCheckedChange={(v) => setNotifications({ ...notifications, firAssignments: v })}
                />
                <ToggleRow
                  title="Critical priority cases"
                  description="Immediate alerts for critical cases in your district"
                  checked={notifications.critical}
                  onCheckedChange={(v) => setNotifications({ ...notifications, critical: v })}
                />
                <ToggleRow
                  title="Weekly digest"
                  description="Weekly summary of your investigations"
                  checked={notifications.weekly}
                  onCheckedChange={(v) => setNotifications({ ...notifications, weekly: v })}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="mt-0">
            <Card className="glass border-white/10">
              <CardHeader><CardTitle className="text-base">Security &amp; access</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 rounded-xl border border-success/30 bg-success/10 p-3 text-sm">
                  <ShieldCheck className="h-5 w-5 text-success" />
                  <div>
                    <div className="font-medium">Two-factor authentication is enabled</div>
                    <div className="text-[11px] text-muted-foreground">Via KSP-issued authenticator</div>
                  </div>
                </div>
                <ToggleRow title="Biometric sign-in" description="Face / fingerprint on trusted devices" defaultChecked />
                <ToggleRow title="Auto sign-out after 15 min idle" defaultChecked />
                <ToggleRow title="Audit log visibility" description="Show your audit log in profile" />
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button variant="outline">Change password</Button>
                  <Button variant="outline">Manage devices</Button>
                  <Button variant="outline" className="text-destructive hover:text-destructive">Sign out everywhere</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

function TabItem({ value, icon: Icon, children }: { value: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <TabsTrigger
      value={value}
      className="justify-start gap-2 rounded-lg data-[state=active]:bg-primary/15 data-[state=active]:text-foreground"
    >
      <Icon className="h-4 w-4" /> {children}
    </TabsTrigger>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <Input defaultValue={defaultValue} className="mt-1 h-10 border-white/10 bg-secondary/40" />
    </div>
  );
}

function ToggleRow({
  title,
  description,
  checked,
  defaultChecked,
  onCheckedChange,
}: {
  title: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <div className="text-sm font-medium">{title}</div>
        {description && <div className="text-[11px] text-muted-foreground">{description}</div>}
      </div>
      <Switch checked={checked} defaultChecked={defaultChecked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
