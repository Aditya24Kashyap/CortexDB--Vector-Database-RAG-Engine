"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import GlassCard from "@/components/GlassCard";
import Button from "@/components/Button";

export default function Dashboard() {

  const quickActionCards = [
    {
      title: "Search Semantically",
      description: "Find documents using natural language queries",
      icon: "🔍",
      href: "/search",
    },
    {
      title: "Upload Documents",
      description: "Add new documents and generate embeddings",
      icon: "📄",
      href: "/documents",
    },
    {
      title: "RAG Chat",
      description: "Chat with your documents using AI",
      icon: "💬",
      href: "/chat",
    },
    {
      title: "View Analytics",
      description: "Explore system performance and metrics",
      icon: "📊",
      href: "/visualizations",
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      <Sidebar />

      {/* Main content */}
      <main className="ml-64 p-8">
        <Header
          title="Dashboard"
          subtitle="Overview of your CortexDB instance"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Documents", value: "0", icon: "📑" },
            { label: "Embeddings Processed", value: "0", icon: "⚙️" },
            { label: "Avg Query Time", value: "0ms", icon: "⚡" },
            { label: "System Health", value: "Ready", icon: "🟢" },
          ].map((stat, i) => (
            <div key={i}>
              <GlassCard>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground-secondary text-sm mb-2">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-accent-primary">
                      {stat.value}
                    </p>
                  </div>
                  <span className="text-4xl">{stat.icon}</span>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActionCards.map((card, i) => (
              <div key={i}>
                <GlassCard className="h-full flex flex-col justify-between">
                  <div>
                    <div className="text-4xl mb-3">{card.icon}</div>
                    <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                    <p className="text-foreground-secondary text-sm">
                      {card.description}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4 w-full"
                    onClick={() => {
                      window.location.href = card.href;
                    }}
                  >
                    Go →
                  </Button>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* System Info */}
        <GlassCard>
          <h2 className="text-xl font-bold mb-4">System Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-foreground-secondary text-sm mb-1">
                Backend Status
              </p>
              <p className="text-lg font-semibold text-accent-primary">
                Connected
              </p>
            </div>
            <div>
              <p className="text-foreground-secondary text-sm mb-1">
                API Endpoint
              </p>
              <p className="font-code text-sm text-foreground">
                localhost:8080
              </p>
            </div>
          </div>
        </GlassCard>
      </main>
    </div>
  );
}
