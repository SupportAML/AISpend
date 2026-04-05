"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

export default function SettingsPage() {
  const [name, setName] = useState("Alex Johnson");
  const [email, setEmail] = useState("alex@example.com");

  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [newChargeAlerts, setNewChargeAlerts] = useState(false);
  const [monthlyReport, setMonthlyReport] = useState(true);

  const [budget, setBudget] = useState("500");
  const currentSpend = 347;
  const budgetNum = Number(budget) || 1;
  const spendPercent = Math.min(Math.round((currentSpend / budgetNum) * 100), 100);

  return (
    <div className="flex flex-col gap-8 p-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account preferences and notification settings.
        </p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your personal account information.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Button className="self-start mt-2">Save Changes</Button>
        </CardContent>
      </Card>

      <Separator />

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Choose what alerts and summaries you receive.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <NotificationRow
            label="Budget alerts"
            description="Get notified when approaching your spending limit"
            checked={budgetAlerts}
            onCheckedChange={setBudgetAlerts}
          />
          <NotificationRow
            label="Weekly spend summary"
            description="Receive a weekly breakdown of your AI tool spending"
            checked={weeklySummary}
            onCheckedChange={setWeeklySummary}
          />
          <NotificationRow
            label="New charge alerts"
            description="Get notified for every new charge across connected tools"
            checked={newChargeAlerts}
            onCheckedChange={setNewChargeAlerts}
          />
          <NotificationRow
            label="Monthly report"
            description="Detailed monthly spending report delivered to your email"
            checked={monthlyReport}
            onCheckedChange={setMonthlyReport}
          />
        </CardContent>
      </Card>

      <Separator />

      {/* Budget */}
      <Card>
        <CardHeader>
          <CardTitle>Budget</CardTitle>
          <CardDescription>
            Set a monthly spending limit for all AI tools.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="budget">Monthly budget limit ($)</Label>
            <Input
              id="budget"
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="max-w-[200px]"
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Current spend: <span className="font-medium text-foreground">${currentSpend}</span>
              </span>
              <span className="text-muted-foreground">
                {spendPercent}% of ${budgetNum}
              </span>
            </div>
            <Progress value={spendPercent} />
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Danger Zone */}
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>
            Irreversible actions that affect your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
            Delete Account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function NotificationRow({
  label,
  description,
  checked,
  onCheckedChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
