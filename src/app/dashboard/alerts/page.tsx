"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

const alertHistory = [
  { message: "Budget 50% reached", date: "Apr 3" },
  { message: "OpenAI API spike detected", date: "Apr 2" },
  { message: "New subscription: Cursor Pro", date: "Mar 28" },
];

export default function AlertsPage() {
  const [rules, setRules] = useState([
    { id: "monthly", label: "Monthly budget threshold", value: "500", enabled: true },
    { id: "daily", label: "Daily spend limit", value: "25", enabled: true },
    { id: "single", label: "Single charge alert (>$)", value: "10", enabled: true },
  ]);

  function toggleRule(id: string) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  }

  function updateRuleValue(id: string, value: string) {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, value } : r))
    );
  }

  return (
    <div className="flex flex-col gap-8 p-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Alerts</h1>
        <p className="text-muted-foreground mt-1">
          Monitor spending thresholds and get notified about unusual activity.
        </p>
      </div>

      {/* Active Alerts */}
      <div>
        <h2 className="text-lg font-medium mb-4">Active Alerts</h2>
        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Monthly spend approaching limit
                    <Badge className="bg-amber-500 text-white">Warning</Badge>
                  </CardTitle>
                  <CardDescription className="mt-1">
                    69% of $500 budget used &mdash; $345.43 spent so far this month
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all"
                  style={{ width: "69%" }}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    OpenAI API spend +45% vs last month
                    <Badge variant="destructive">Critical</Badge>
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Current month: $127.43 vs last month: $87.88 &mdash; unusual
                    spike detected
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      </div>

      <Separator />

      {/* Alert Rules */}
      <div>
        <h2 className="text-lg font-medium mb-4">Alert Rules</h2>
        <Card>
          <CardContent className="flex flex-col gap-5 pt-2">
            {rules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                    <Label
                      htmlFor={`rule-${rule.id}`}
                      className="text-sm font-medium"
                    >
                      {rule.label}
                    </Label>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-sm text-muted-foreground">$</span>
                    <Input
                      id={`rule-${rule.id}`}
                      type="number"
                      value={rule.value}
                      onChange={(e) => updateRuleValue(rule.id, e.target.value)}
                      className="w-20 h-8 text-sm"
                      disabled={!rule.enabled}
                    />
                  </div>
                </div>
                <Switch
                  checked={rule.enabled}
                  onCheckedChange={() => toggleRule(rule.id)}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Alert History */}
      <div>
        <h2 className="text-lg font-medium mb-4">Alert History</h2>
        <Card>
          <CardContent className="flex flex-col divide-y">
            {alertHistory.map((alert, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <span className="text-sm">{alert.message}</span>
                <span className="text-xs text-muted-foreground shrink-0 ml-4">
                  {alert.date}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
