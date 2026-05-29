"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import GlassCard from "@/components/GlassCard";
import Button from "@/components/Button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface BenchmarkResult {
  algorithm: string;
  dataset: string;
  queryTime: number;
  accuracy: number;
  memoryUsed: number;
  throughput: number;
}

export default function Benchmarks() {
  const [benchmarkData, setBenchmarkData] = useState<BenchmarkResult[]>([]);
  const [running, setRunning] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBenchmarks = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/benchmarks");
        if (response.ok) {
          const data = await response.json();
          setBenchmarkData(data.results || generateMockBenchmarks());
        } else {
          setBenchmarkData(generateMockBenchmarks());
        }
      } catch (error) {
        console.log("[v0] Failed to fetch benchmarks");
        setBenchmarkData(generateMockBenchmarks());
      } finally {
        setLoading(false);
      }
    };

    fetchBenchmarks();
  }, []);

  const generateMockBenchmarks = () => {
    const algorithms = ["HNSW", "KD-Tree", "Brute Force"];
    const datasets = ["1M", "10M", "100M"];
    const results = [];

    for (const algo of algorithms) {
      for (const dataset of datasets) {
        const scale = parseInt(dataset) / 1000000;
        results.push({
          algorithm: algo,
          dataset,
          queryTime: (Math.random() * 50 + 10) * scale,
          accuracy: 95 + Math.random() * 5,
          memoryUsed: Math.random() * 2000 + 500,
          throughput: 5000 / (scale * (1 + Math.random() * 2)),
        });
      }
    }

    return results;
  };

  const handleRunBenchmarks = async () => {
    setRunning(true);
    try {
      const response = await fetch(
        "http://localhost:8080/api/benchmarks/run",
        {
          method: "POST",
        }
      );

      if (response.ok) {
        const data = await response.json();
        setBenchmarkData(data.results || generateMockBenchmarks());
      }
    } catch (error) {
      console.log("[v0] Benchmark run error:", error);
    } finally {
      setRunning(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Prepare data for chart
  const chartData = benchmarkData.reduce(
    (acc, item) => {
      const existing = acc.find((d) => d.dataset === item.dataset);
      if (existing) {
        existing[item.algorithm] = item.queryTime;
      } else {
        acc.push({
          dataset: item.dataset,
          [item.algorithm]: item.queryTime,
        });
      }
      return acc;
    },
    [] as Record<string, any>[]
  );

  return (
    <div className="bg-background min-h-screen">
      <Sidebar />

      <main className="ml-64 p-8">
        <Header
          title="Benchmarks"
          subtitle="Algorithm performance comparison across datasets"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Run Button */}
          <motion.div variants={itemVariants}>
            <div className="flex gap-4">
              <Button
                onClick={handleRunBenchmarks}
                disabled={running}
                className="flex-shrink-0"
              >
                {running ? "Running Benchmarks..." : "Run Benchmarks"}
              </Button>
              <p className="text-foreground-secondary flex items-center">
                Run comprehensive performance tests across all algorithms
              </p>
            </div>
          </motion.div>

          {/* Query Time Comparison Chart */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <h2 className="text-xl font-bold mb-6">Query Time Comparison</h2>
              {loading ? (
                <div className="h-80 flex items-center justify-center text-foreground-secondary">
                  Loading benchmarks...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#00d4ff20" />
                    <XAxis
                      dataKey="dataset"
                      stroke="#b0b0c8"
                      label={{
                        value: "Dataset Size",
                        position: "insideBottomRight",
                        offset: -5,
                        fill: "#b0b0c8",
                      }}
                    />
                    <YAxis
                      stroke="#b0b0c8"
                      label={{
                        value: "Query Time (ms)",
                        angle: -90,
                        position: "insideLeft",
                        fill: "#b0b0c8",
                      }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(26, 26, 46, 0.9)",
                        border: "1px solid #00d4ff",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar
                      dataKey="HNSW"
                      fill="#00d4ff"
                      name="HNSW"
                    />
                    <Bar
                      dataKey="KD-Tree"
                      fill="#7c3aed"
                      name="KD-Tree"
                    />
                    <Bar
                      dataKey="Brute Force"
                      fill="#ec4899"
                      name="Brute Force"
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </GlassCard>
          </motion.div>

          {/* Results Table */}
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold mb-4">Detailed Results</h2>
            <div className="overflow-x-auto">
              <GlassCard>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border-color">
                      <th className="text-left py-3 px-4 font-semibold">
                        Algorithm
                      </th>
                      <th className="text-left py-3 px-4 font-semibold">
                        Dataset
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Query Time
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Accuracy
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Memory
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Throughput
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {benchmarkData.map((result, i) => (
                      <tr
                        key={i}
                        className="border-b border-border-color hover:bg-surface-glass transition-colors"
                      >
                        <td className="py-3 px-4 text-accent-primary font-semibold">
                          {result.algorithm}
                        </td>
                        <td className="py-3 px-4 text-foreground">
                          {result.dataset}
                        </td>
                        <td className="text-right py-3 px-4">
                          {result.queryTime.toFixed(2)} ms
                        </td>
                        <td className="text-right py-3 px-4 text-accent-primary">
                          {result.accuracy.toFixed(2)}%
                        </td>
                        <td className="text-right py-3 px-4">
                          {(result.memoryUsed / 1024).toFixed(1)} MB
                        </td>
                        <td className="text-right py-3 px-4">
                          {result.throughput.toFixed(0)} ops/s
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GlassCard>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
