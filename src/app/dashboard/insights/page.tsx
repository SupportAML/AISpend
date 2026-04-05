import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const metrics = [
  {
    label: "Cost per commit",
    value: "$0.43",
    detail: "Based on 807 commits this month",
  },
  {
    label: "Cost per hour coding",
    value: "$2.89",
    detail: "Based on 120 hours",
  },
  {
    label: "Most expensive tool",
    value: "OpenAI API",
    detail: "$127.43 this month",
  },
  {
    label: "Cheapest per-use",
    value: "GitHub Copilot",
    detail: "$0.02/suggestion",
  },
];

const suggestions = [
  "Switch Claude API calls from Opus to Sonnet for batch processing \u2014 save ~$34/mo",
  "Your ChatGPT Plus usage is low (2hrs/week) \u2014 consider downgrading to free tier \u2014 save $20/mo",
  "Enable Anthropic prompt caching \u2014 estimated 30% cost reduction on repeated queries",
];

const monthlyTrend = [
  { month: "Feb", spend: "$312" },
  { month: "Mar", spend: "$329" },
  { month: "Apr", spend: "$347", note: "projected" },
];

export default function InsightsPage() {
  const score = 78;

  return (
    <div className="flex flex-col gap-8 p-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Insights</h1>
        <p className="text-muted-foreground mt-1">
          AI-powered analysis of your spending patterns and optimization
          opportunities.
        </p>
      </div>

      {/* Cost Efficiency Score */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Efficiency Score</CardTitle>
          <CardDescription>
            How efficiently you are using your AI tool budget.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-8">
            <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-muted"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={`${(score / 100) * 327} 327`}
                  strokeLinecap="round"
                  className="text-primary"
                />
              </svg>
              <span className="absolute text-3xl font-bold tabular-nums">
                {score}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-lg font-medium">{score}/100</span>
              <span className="text-sm text-muted-foreground">
                Your score is above average. There are a few optimizations that
                could save you over $50/mo.
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div>
        <h2 className="text-lg font-medium mb-4">Key Metrics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.label} size="sm">
              <CardHeader>
                <CardDescription>{metric.label}</CardDescription>
                <CardTitle className="text-xl">{metric.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-xs text-muted-foreground">
                  {metric.detail}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Separator />

      {/* Optimization Suggestions */}
      <div>
        <h2 className="text-lg font-medium mb-4">Optimization Suggestions</h2>
        <div className="flex flex-col gap-3">
          {suggestions.map((suggestion, i) => (
            <Card key={i} size="sm">
              <CardContent className="flex items-start gap-3">
                <Badge variant="secondary" className="shrink-0 mt-0.5">
                  Tip
                </Badge>
                <span className="text-sm">{suggestion}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Separator />

      {/* Monthly Trend */}
      <div>
        <h2 className="text-lg font-medium mb-4">Monthly Trend</h2>
        <Card>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="py-2 text-left font-medium text-muted-foreground">
                      Month
                    </th>
                    <th className="py-2 text-right font-medium text-muted-foreground">
                      Total Spend
                    </th>
                    <th className="py-2 text-right font-medium text-muted-foreground">
                      Change
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyTrend.map((row, i) => {
                    const prev = i > 0 ? parseInt(monthlyTrend[i - 1].spend.replace("$", "")) : null;
                    const curr = parseInt(row.spend.replace("$", ""));
                    const change = prev !== null ? curr - prev : null;
                    return (
                      <tr key={row.month} className="border-b last:border-0">
                        <td className="py-3 font-medium">
                          {row.month} 2025
                          {row.note && (
                            <Badge variant="outline" className="ml-2 text-xs">
                              {row.note}
                            </Badge>
                          )}
                        </td>
                        <td className="py-3 text-right tabular-nums">
                          {row.spend}
                        </td>
                        <td className="py-3 text-right tabular-nums">
                          {change !== null ? (
                            <span className="text-amber-600">
                              +${change}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">\u2014</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
