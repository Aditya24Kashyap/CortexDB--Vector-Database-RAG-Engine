"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import GlassCard from "@/components/GlassCard";
import Button from "@/components/Button";

interface Document {
  id: string;
  title: string;
  uploadedAt: string;
  size: number;
  embeddingStatus: "pending" | "processing" | "completed" | "failed";
  tokens: number;
}

export default function Documents() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await fetch("http://localhost:8080/api/documents/upload", {
          method: "POST",
          body: formData,
        });

        if (response.ok) {
          const data = await response.json();
          setDocuments((prev) => [
            ...prev,
            {
              id: data.id,
              title: file.name,
              uploadedAt: new Date().toISOString(),
              size: file.size,
              embeddingStatus: "pending",
              tokens: 0,
            },
          ]);
        }
      } catch (error) {
        console.log("[v0] Upload error:", error);
      }
    }
    setUploading(false);
  };

  const handleDeleteDocument = async (id: string) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/documents/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setDocuments((prev) => prev.filter((doc) => doc.id !== id));
      }
    } catch (error) {
      console.log("[v0] Delete error:", error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-accent-primary";
      case "processing":
        return "text-accent-secondary";
      case "pending":
        return "text-foreground-secondary";
      case "failed":
        return "text-accent-tertiary";
      default:
        return "text-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return "✅";
      case "processing":
        return "⏳";
      case "pending":
        return "⏳";
      case "failed":
        return "❌";
      default:
        return "📄";
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <Sidebar />

      <main className="ml-64 p-8">
        <Header
          title="Documents"
          subtitle="Manage your documents and embeddings"
        />

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <GlassCard>
            <h2 className="text-xl font-bold mb-4">Upload New Document</h2>
            <div
              className="border-2 border-dashed border-accent-primary border-opacity-30 rounded-lg p-8 text-center cursor-pointer hover:border-opacity-50 transition-all"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
                accept=".txt,.pdf,.md,.json"
              />
              <div className="text-4xl mb-3">📁</div>
              <p className="text-lg font-semibold mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-foreground-secondary">
                Supported formats: TXT, PDF, MD, JSON
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Select Files"}
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Documents List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold mb-4">
            Your Documents ({documents.length})
          </h2>

          {documents.length === 0 ? (
            <GlassCard>
              <div className="text-center py-8">
                <p className="text-foreground-secondary text-lg">
                  No documents yet. Upload one to get started!
                </p>
              </div>
            </GlassCard>
          ) : (
            <div className="space-y-4">
              {documents.map((doc, i) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <GlassCard>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold">{doc.title}</h3>
                          <span className={`text-lg ${getStatusColor(doc.embeddingStatus)}`}>
                            {getStatusIcon(doc.embeddingStatus)}
                          </span>
                        </div>
                        <p className="text-sm text-foreground-secondary">
                          Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                          {" • "}
                          {(doc.size / 1024).toFixed(1)} KB{" • "}
                          {doc.tokens} tokens
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteDocument(doc.id)}
                      >
                        Delete
                      </Button>
                    </div>
                    <div className="w-full bg-background-secondary rounded h-1">
                      <motion.div
                        className="bg-gradient-to-r from-accent-primary to-accent-secondary h-1 rounded"
                        initial={{ width: 0 }}
                        animate={{
                          width:
                            doc.embeddingStatus === "completed"
                              ? "100%"
                              : "50%",
                        }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
