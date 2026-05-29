"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import GlassCard from "@/components/GlassCard";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

interface DataPoint {
  x: number;
  y: number;
  label: string;
  value?: number;
}

interface PerformanceMetric {
  timestamp: string;
  queryTime: number;
  throughput: number;
}

export default function Visualizations() {
  const [pcaData, setPcaData] = useState<DataPoint[]>([]);
  const [performanceData, setPerformanceData] = useState<PerformanceMetric[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch PCA visualization data
        const pcaResponse = await fetch("http://localhost:8080/api/visualizations/pca");
        if (pcaResponse.ok) {
          const data = await pcaResponse.json();
          setPcaData(data.points || generateMockPcaData());
        } else {
          setPcaData(generateMockPcaData());
        }

        // Fetch performance metrics
        const perfResponse = await fetch(
          "http://localhost:8080/api/visualizations/performance"
        );
        if (perfResponse.ok) {
          const data = await perfResponse.json();
          setPerformanceData(data.metrics || generateMockPerformanceData());
        } else {
          setPerformanceData(generateMockPerformanceData());
        }
      } catch (error) {
        console.log("[v0] Failed to fetch visualization data");
        setPcaData(generateMockPcaData());
        setPerformanceData(generateMockPerformanceData());
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const generateMockPcaData = () => {
    return Array.from({ length: 100 }, (_, i) => ({
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
      label: `embedding_${i}`,
      value: Math.random() * 100,
    }));
  };

  const generateMockPerformanceData = () => {
    return Array.from({ length: 24 }, (_, i) => ({
      timestamp: `${i}:00`,
      queryTime: Math.random() * 50 + 10,
      throughput: Math.random() * 1000 + 500,
    }));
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

  return (
    <div className="bg-background min-h-screen">
      <Sidebar />

      <main className="ml-64 p-8">
        <Header
          title="Visualizations"
          subtitle="Explore embeddings and performance metrics"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* PCA Scatter Plot */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <h2 className="text-xl font-bold mb-6">
                Embedding Space (PCA Projection)
              </h2>
              {loading ? (
                <div className="h-80 flex items-center justify-center text-foreground-secondary">
                  Loading visualization...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={400}>
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#00d4ff20" />
                    <XAxis
                      type="number"
                      dataKey="x"
                      stroke="#b0b0c8"
                      dot={false}
                    />
                    <YAxis
                      type="number"
                      dataKey="y"
                      stroke="#b0b0c8"
                      dot={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(26, 26, 46, 0.9)",
                        border: "1px solid #00d4ff",
                        borderRadius: "8px",
                      }}
                      cursor={{ fill: "rgba(0, 212, 255, 0.1)" }}
                    />
                    <Scatter
                      name="Embeddings"
                      data={pcaData}
                      fill="#00d4ff"
                      fillOpacity={0.6}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              )}
              <p className="text-sm text-foreground-secondary mt-4">
                Each point represents an embedded document in 2D space
              </p>
            </GlassCard>
          </motion.div>

          {/* Performance Metrics Chart */}
          <motion.div variants={itemVariants}>
            <GlassCard>
              <h2 className="text-xl font-bold mb-6">System Performance</h2>
              {loading ? (
                <div className="h-80 flex items-center justify-center text-foreground-secondary">
                  Loading metrics...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#00d4ff20" />
                    <XAxis
                      dataKey="timestamp"
                      stroke="#b0b0c8"
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis stroke="#b0b0c8" tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(26, 26, 46, 0.9)",
                        border: "1px solid #00d4ff",
                        borderRadius: "8px",
                      }}
                      cursor={{ stroke: "#00d4ff" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="queryTime"
                      stroke="#00d4ff"
                      dot={false}
                      strokeWidth={2}
                      name="Query Time (ms)"
                    />
                    <Line
                      type="monotone"
                      dataKey="throughput"
                      stroke="#7c3aed"
                      dot={false}
                      strokeWidth={2}
                      name="Throughput (ops/s)"
                      yAxisId="right"
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </GlassCard>
          </motion.div>

          {/* Algorithm Comparison Grid */}
          <motion.div variants={itemVariants}>
            <h2 className="text-2xl font-bold mb-4">Algorithm Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "HNSW",
                  speed: "⚡ Very Fast",
                  accuracy: "99%",
                  memory: "Medium",
                },
                {
                  name: "KD-Tree",
                  speed: "⚡ Fast",
                  accuracy: "100%",
                  memory: "Low",
                },
                {
                  name: "Brute Force",
                  speed: "🐢 Slow",
                  accuracy: "100%",
                  memory: "High",
                },
              ].map((algo) => (
                <GlassCard key={algo.name}>
                  <h3 className="text-lg font-bold mb-4">{algo.name}</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-foreground-secondary mb-1">
                        Speed
                      </p>
                      <p className="font-semibold text-accent-primary">
                        {algo.speed}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground-secondary mb-1">
                        Accuracy
                      </p>
                      <p className="font-semibold text-accent-primary">
                        {algo.accuracy}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground-secondary mb-1">
                        Memory
                      </p>
                      <p className="font-semibold text-accent-secondary">
                        {algo.memory}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
