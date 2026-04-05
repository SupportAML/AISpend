"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Tool {
  id: string;
  name: string;
  description: string;
  color: string;
  connected: boolean;
  cost: string;
  connectionMethod: string;
}

const initialTools: Tool[] = [
  {
    id: "claude",
    name: "Claude Pro",
    description: "Anthropic's AI assistant for code and reasoning",
    color: "bg-orange-500",
    connected: true,
    cost: "$20/mo",
    connectionMethod: "Connected via Anthropic account",
  },
  {
    id: "cursor",
    name: "Cursor",
    description: "AI-powered code editor with intelligent completions",
    color: "bg-violet-500",
    connected: true,
    cost: "$20/mo",
    connectionMethod: "Connected via subscription",
  },
  {
    id: "openai-api",
    name: "OpenAI API",
    description: "GPT models for code generation and analysis",
    color: "bg-emerald-500",
    connected: true,
    cost: "$127.43 this month",
    connectionMethod: "Connected via API key",
  },
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    description: "Conversational AI for development tasks",
    color: "bg-green-500",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via OpenAI account",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    description: "AI pair programmer integrated with your IDE",
    color: "bg-gray-700",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via GitHub",
  },
  {
    id: "vercel",
    name: "Vercel",
    description: "Deployment platform with AI-powered features",
    color: "bg-black",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via Vercel account",
  },
  {
    id: "supabase",
    name: "Supabase",
    description: "Open source Firebase alternative with AI integrations",
    color: "bg-emerald-600",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via Supabase account",
  },
  {
    id: "bedrock",
    name: "AWS Bedrock",
    description: "Managed foundation models from AWS",
    color: "bg-amber-500",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via AWS credentials",
  },
  {
    id: "google-ai",
    name: "Google AI Studio",
    description: "Gemini models for multimodal AI development",
    color: "bg-blue-500",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via Google account",
  },
  {
    id: "replicate",
    name: "Replicate",
    description: "Run open-source ML models in the cloud",
    color: "bg-red-500",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via API key",
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    description: "Open-source ML models and inference API",
    color: "bg-yellow-500",
    connected: false,
    cost: "Not connected",
    connectionMethod: "Connect via API key",
  },
];

export default function ConnectionsPage() {
  const [tools, setTools] = useState<Tool[]>(initialTools);

  const connectedTools = tools.filter((t) => t.connected);
  const availableTools = tools.filter((t) => !t.connected);

  function handleToggle(id: string) {
    setTools((prev) =>
      prev.map((tool) =>
        tool.id === id ? { ...tool, connected: !tool.connected } : tool
      )
    );
  }

  return (
    <div className="flex flex-col gap-8 p-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Connections</h1>
        <p className="text-muted-foreground mt-1">
          Manage your AI tool integrations and track spend across services.
        </p>
      </div>

      <div>
        <h2 className="text-lg font-medium mb-4">
          Connected
          <Badge variant="default" className="ml-2 bg-emerald-600">
            {connectedTools.length}
          </Badge>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {connectedTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              onToggle={() => handleToggle(tool.id)}
            />
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h2 className="text-lg font-medium mb-4">Available to Connect</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {availableTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              onToggle={() => handleToggle(tool.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ToolCard({
  tool,
  onToggle,
}: {
  tool: Tool;
  onToggle: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div
            className={`h-9 w-9 rounded-full ${tool.color} shrink-0`}
          />
          <div className="min-w-0">
            <CardTitle className="flex items-center gap-2">
              {tool.name}
              {tool.connected && (
                <Badge variant="default" className="bg-emerald-600 text-xs">
                  Connected
                </Badge>
              )}
            </CardTitle>
            <CardDescription className="truncate">
              {tool.description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {tool.connected ? tool.cost : tool.connectionMethod}
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          variant={tool.connected ? "outline" : "default"}
          size="sm"
          className="w-full"
          onClick={onToggle}
        >
          {tool.connected ? "Disconnect" : "Connect"}
        </Button>
      </CardFooter>
    </Card>
  );
}
