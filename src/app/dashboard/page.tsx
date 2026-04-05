"use client";

import {
  DollarSign,
  Plug,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CreditCard,
  Activity,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

// --- Mock Data ---

const totalSpend = 347.0;

const summaryCards = [
  {
    title: "Total Monthly Spend",
    value: "$347.00",
    change: "+12%",
    changeType: "up" as const,
    icon: DollarSign,
  },
  {
    title: "Active Tools",
    value: "6",
    change: "2 usage-based",
    changeType: "neutral" as const,
    icon: Plug,
  },
  {
    title: "Avg Daily Cost",
    value: "$11.57",
    change: "30-day avg",
    changeType: "neutral" as const,
    icon: Activity,
  },
  {
    title: "Month over Month",
    value: "-3%",
    change: "Saving $10.70",
    changeType: "down" as const,
    icon: TrendingDown,
  },
];

const tools = [
  {
    name: "Claude Pro",
    type: "Subscription",
    cost: 20,
    icon: "C",
    color: "bg-orange-500",
  },
  {
    name: "Cursor Pro",
    type: "Subscription",
    cost: 20,
    icon: "Cu",
    color: "bg-blue-500",
  },
  {
    name: "ChatGPT Plus",
    type: "Subscription",
    cost: 20,
    icon: "G",
    color: "bg-emerald-500",
  },
  {
    name: "OpenAI API",
    type: "API Usage",
    cost: 127.43,
    icon: "OA",
    color: "bg-violet-500",
  },
  {
    name: "Anthropic API",
    type: "API Usage",
    cost: 89.2,
    icon: "An",
    color: "bg-amber-500",
  },
  {
    name: "Vercel Pro",
    type: "Subscription",
    cost: 20,
    icon: "V",
    color: "bg-zinc-700",
  },
  {
    name: "GitHub Copilot",
    type: "Subscription",
    cost: 19,
    icon: "GH",
    color: "bg-gray-600",
  },
  {
    name: "Supabase Pro",
    type: "Subscription",
    cost: 25,
    icon: "S",
    color: "bg-green-600",
  },
];

const recentActivity = [
  {
    tool: "Anthropic API",
    description: "1.2M tokens",
    amount: 12.4,
    when: "Today",
  },
  {
    tool: "OpenAI API",
    description: "gpt-4o batch",
    amount: 8.9,
    when: "Yesterday",
  },
  {
    tool: "Vercel",
    description: "bandwidth overage",
    amount: 2.1,
    when: "2 days ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardDescription className="text-sm font-medium">
                {card.title}
              </CardDescription>
              <card.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <div className="mt-1 flex items-center gap-1 text-xs">
                {card.changeType === "up" && (
                  <>
                    <ArrowUpRight className="size-3 text-red-500" />
                    <span className="text-red-500">{card.change}</span>
                    <span className="text-muted-foreground">vs last month</span>
                  </>
                )}
                {card.changeType === "down" && (
                  <>
                    <ArrowDownRight className="size-3 text-emerald-500" />
                    <span className="text-emerald-500">{card.change}</span>
                  </>
                )}
                {card.changeType === "neutral" && (
                  <span className="text-muted-foreground">{card.change}</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tools Grid */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Tool Breakdown</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => {
            const pct = Math.round((tool.cost / totalSpend) * 100);
            const isUsage = tool.type === "API Usage";

            return (
              <Card key={tool.name} className="relative overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-8 items-center justify-center rounded-md text-xs font-bold text-white ${tool.color}`}
                      >
                        {tool.icon}
                      </div>
                      <div>
                        <CardTitle className="text-sm">{tool.name}</CardTitle>
                        <div className="mt-0.5 flex items-center gap-1.5">
                          <span
                            className={`inline-block size-1.5 rounded-full ${
                              isUsage ? "bg-amber-400" : "bg-emerald-400"
                            }`}
                          />
                          <span className="text-xs text-muted-foreground">
                            {tool.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-semibold tabular-nums">
                      ${tool.cost.toFixed(2)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {isUsage ? "this month" : "/mo"}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{pct}% of total</span>
                    </div>
                    <Progress value={pct} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">Recent Activity</h2>
        <Card>
          <CardContent className="p-0">
            {recentActivity.map((item, i) => (
              <div key={i}>
                {i > 0 && <Separator />}
                <div className="flex items-center justify-between px-5 py-4">
                  <div className="flex items-center gap-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-muted">
                      <CreditCard className="size-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {item.tool}{" "}
                        <span className="font-normal text-muted-foreground">
                          &mdash; {item.description}
                        </span>
                      </p>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="size-3" />
                        {item.when}
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="tabular-nums">
                    -${item.amount.toFixed(2)}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
