"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
  icon: string;
}

const navItems: NavItem[] = [
  { name: "Dashboard", href: "/", icon: "📊" },
  { name: "Semantic Search", href: "/search", icon: "🔍" },
  { name: "Documents", href: "/documents", icon: "📄" },
  { name: "RAG Chat", href: "/chat", icon: "💬" },
  { name: "Visualizations", href: "/visualizations", icon: "📈" },
  { name: "Benchmarks", href: "/benchmarks", icon: "⚡" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-lg border-r border-border-color overflow-y-auto">
      <div className="p-6">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            CortexDB
          </h1>
          <p className="text-sm text-foreground-secondary mt-1">
            Vector Database Engine
          </p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-background"
                      : "text-foreground hover:bg-surface-glass"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="glass-sm p-4 rounded-lg">
            <p className="text-xs text-foreground-secondary">
              Backend: <span className="text-accent-primary">localhost:8080</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
