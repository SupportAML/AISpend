import Link from "next/link";
import {
  LayoutDashboard,
  Lightbulb,
  Bell,
  Check,
  ArrowRight,
  Zap,
  Bot,
  Code2,
  Sparkles,
  Cloud,
  Database,
  Cpu,
  BrainCircuit,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const tools = [
  { name: "Claude", icon: BrainCircuit },
  { name: "Cursor", icon: Code2 },
  { name: "ChatGPT", icon: Bot },
  { name: "Copilot", icon: Sparkles },
  { name: "Vercel", icon: Cloud },
  { name: "Supabase", icon: Database },
  { name: "OpenAI API", icon: Cpu },
  { name: "Anthropic API", icon: Zap },
];

const features = [
  {
    title: "Unified Dashboard",
    description:
      "See all your AI tool spend in a single, beautiful view. No more juggling billing pages across a dozen services.",
    icon: LayoutDashboard,
  },
  {
    title: "Smart Insights",
    description:
      "Understand your cost per commit, usage patterns over time, and ROI metrics that actually matter to engineering teams.",
    icon: Lightbulb,
  },
  {
    title: "Budget Alerts",
    description:
      "Set spending thresholds and get notified before you overspend. Never be surprised by an AI bill again.",
    icon: Bell,
  },
];

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    description: "For individuals getting started",
    features: [
      "Track up to 3 tools",
      "Basic dashboard",
      "30-day history",
      "Email support",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9",
    description: "For developers who ship daily",
    features: [
      "Unlimited tools",
      "Full usage history",
      "ROI insights",
      "Budget alerts",
      "Team sharing",
      "CSV exports",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$29",
    description: "For engineering teams at scale",
    features: [
      "Everything in Pro",
      "Team dashboards",
      "Role-based access",
      "SSO integration",
      "Priority support",
      "API access",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-600">
              <Zap className="size-4 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              AISpend
            </span>
          </Link>
          <div className="hidden items-center gap-6 text-sm md:flex">
            <a
              href="#features"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </a>
            <Link
              href="/dashboard"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
            <Separator orientation="vertical" className="!h-5" />
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]" />
          <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 sm:py-32 lg:py-40">
            <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1">
              <Sparkles className="size-3 text-emerald-600" />
              Now tracking 8+ AI tools
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Stop guessing what{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                AI costs you
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Track all your AI developer tool spend in one place. From API
              calls to IDE copilots, finally see where your money goes and make
              smarter decisions.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="h-11 gap-2 bg-emerald-600 px-6 text-white hover:bg-emerald-700"
                >
                  Start Free
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg" className="h-11 px-6">
                  See Demo
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No credit card required. Free forever for up to 3 tools.
            </p>
          </div>
        </section>

        {/* Tools Bar */}
        <section className="border-y bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <p className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Works with the tools you already use
            </p>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <div
                    key={tool.name}
                    className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <div className="flex size-10 items-center justify-center rounded-lg border bg-background shadow-sm">
                      <Icon className="size-5" />
                    </div>
                    <span className="text-xs font-medium">{tool.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="secondary" className="mb-4 px-3 py-1">
                Features
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to manage AI spend
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Built by developers, for developers. No more spreadsheet
                guesswork.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={feature.title}
                    className="border-0 bg-background shadow-none ring-1 ring-border transition-shadow hover:shadow-md"
                  >
                    <CardHeader>
                      <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-emerald-600/10">
                        <Icon className="size-5 text-emerald-600" />
                      </div>
                      <CardTitle className="text-lg">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-16 bg-muted/30">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="secondary" className="mb-4 px-3 py-1">
                Pricing
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Start free. Upgrade when you need more power.
              </p>
            </div>
            <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-3">
              {pricingTiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={
                    tier.highlighted
                      ? "relative border-0 ring-2 ring-emerald-600 shadow-lg"
                      : "border-0 ring-1 ring-border"
                  }
                >
                  {tier.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-emerald-600 text-white">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className="pb-0">
                    <CardTitle className="text-lg">{tier.name}</CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold tracking-tight">
                        {tier.price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        /month
                      </span>
                    </div>
                    <Link href="/dashboard" className="block">
                      <Button
                        className={
                          tier.highlighted
                            ? "w-full bg-emerald-600 text-white hover:bg-emerald-700"
                            : "w-full"
                        }
                        variant={tier.highlighted ? "default" : "outline"}
                        size="lg"
                      >
                        {tier.cta}
                      </Button>
                    </Link>
                    <Separator />
                    <ul className="space-y-3 text-sm">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5">
                          <Check className="size-4 shrink-0 text-emerald-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t">
          <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to take control of your AI spend?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Join thousands of developers who track, optimize, and save on
              their AI tool costs every month.
            </p>
            <div className="mt-8">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="h-11 gap-2 bg-emerald-600 px-8 text-white hover:bg-emerald-700"
                >
                  Get Started for Free
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-md bg-emerald-600">
                <Zap className="size-3.5 text-white" />
              </div>
              <span className="text-sm font-semibold">AISpend</span>
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <a
                href="#features"
                className="transition-colors hover:text-foreground"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="transition-colors hover:text-foreground"
              >
                Pricing
              </a>
              <Link
                href="/dashboard"
                className="transition-colors hover:text-foreground"
              >
                Dashboard
              </Link>
              <a href="#" className="transition-colors hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Terms
              </a>
            </nav>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} AISpend. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
