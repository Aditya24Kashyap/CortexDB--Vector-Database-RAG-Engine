"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import GlassCard from "@/components/GlassCard";
import Button from "@/components/Button";

interface SearchResult {
  id: string;
  title: string;
  content: string;
  similarity: number;
  source: string;
}

export default function SemanticSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [algorithm, setAlgorithm] = useState("hnsw");
  const [metric, setMetric] = useState("cosine");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(
        "http://localhost:8080/api/search?algorithm=" +
          algorithm +
          "&metric=" +
          metric,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        setResults(data.results || []);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.log("[v0] Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <Sidebar />

      <main className="ml-64 p-8">
        <Header
          title="Semantic Search"
          subtitle="Find documents using natural language queries"
        />

        {/* Search Form */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <GlassCard className="mb-6">
            <div className="space-y-4">
              {/* Search Input */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Search Query
                </label>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter your search query..."
                  className="w-full"
                  autoFocus
                />
              </div>

              {/* Algorithm and Metric Selectors */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Algorithm
                  </label>
                  <select
                    value={algorithm}
                    onChange={(e) => setAlgorithm(e.target.value)}
                    className="w-full"
                  >
                    <option value="hnsw">HNSW</option>
                    <option value="kdtree">KD-Tree</option>
                    <option value="bruteforce">Brute Force</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Similarity Metric
                  </label>
                  <select
                    value={metric}
                    onChange={(e) => setMetric(e.target.value)}
                    className="w-full"
                  >
                    <option value="cosine">Cosine</option>
                    <option value="euclidean">Euclidean</option>
                    <option value="manhattan">Manhattan</option>
                  </select>
                </div>
              </div>

              {/* Search Button */}
              <Button type="submit" className="w-full" disabled={!query.trim()}>
                {loading ? "Searching..." : "Search"}
              </Button>
            </div>
          </GlassCard>
        </motion.form>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold mb-4">
            {results.length > 0
              ? `Found ${results.length} Results`
              : "No results yet"}
          </h2>

          <div className="space-y-4">
            {results.map((result, i) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold">{result.title}</h3>
                      <p className="text-sm text-foreground-secondary">
                        {result.source}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent-primary">
                        {(result.similarity * 100).toFixed(1)}%
                      </div>
                      <p className="text-xs text-foreground-secondary">
                        similarity
                      </p>
                    </div>
                  </div>
                  <p className="text-foreground-secondary line-clamp-2">
                    {result.content}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
