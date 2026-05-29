# CortexDB Frontend

A modern, futuristic React/Next.js frontend for the CortexDB Vector Database engine. Built with cutting-edge design patterns including glassmorphism, gradient accents, and smooth animations.

## Features

### 📊 Dashboard
- **Overview**: Real-time stats showing total documents, embeddings processed, query performance, and system health
- **Quick Actions**: One-click navigation to all major features
- **System Monitor**: Backend connection status and API endpoint info

### 🔍 Semantic Search
- Natural language query interface
- Algorithm selector (HNSW, KD-Tree, Brute Force)
- Similarity metric chooser (Cosine, Euclidean, Manhattan)
- Result cards with relevance scores and source information

### 📄 Documents
- Drag-and-drop file upload interface
- Support for TXT, PDF, MD, JSON formats
- Real-time embedding status tracking
- Document management with delete functionality

### 💬 RAG Chat
- Streaming chat interface with real-time responses
- Document context awareness
- Citation/source tracking
- Multi-turn conversation support

### 📈 Visualizations
- **PCA Projection**: 2D visualization of document embeddings
- **Performance Charts**: Real-time query time and throughput monitoring
- **Algorithm Comparison**: Side-by-side metrics for different search algorithms

### ⚡ Benchmarks
- Algorithm performance comparison across datasets
- Query time, accuracy, memory, and throughput metrics
- Comprehensive results table
- One-click benchmark execution

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion (simplified for performance)
- **Charts**: Recharts for data visualization
- **Frontend**: React 19.2 with TypeScript
- **UI Patterns**: Glassmorphism, gradient accents, semantic HTML

## Design System

### Color Palette
- **Background**: `#0f0f1e` (dark purple-black)
- **Primary Accent**: `#00d4ff` (cyan)
- **Secondary Accent**: `#7c3aed` (purple)
- **Tertiary Accent**: `#ec4899` (pink)
- **Glass Effect**: Rgba(26, 26, 46, 0.4) with backdrop blur

### Typography
- **Sans Serif**: Inter (for UI and body text)
- **Monospace**: Fira Code (for technical data)

## Setup

```bash
npm install
npm run dev
```

Runs at `http://localhost:3000`

## API Integration

The frontend expects the CortexDB backend to be running at `localhost:8080`.

### Core Endpoints:
- `GET /api/stats` - Dashboard statistics
- `POST /api/search?algorithm=<algo>&metric=<metric>` - Semantic search
- `POST /api/documents/upload` - File uploads
- `DELETE /api/documents/<id>` - Delete documents
- `POST /api/rag/chat` - RAG chat with streaming
- `GET /api/visualizations/pca` - PCA embedding data
- `GET /api/visualizations/performance` - Performance metrics
- `GET /api/benchmarks` - Benchmark results
- `POST /api/benchmarks/run` - Run benchmarks

## Component Architecture

```
app/
├── page.tsx (Dashboard)
├── search/page.tsx (Semantic Search)
├── documents/page.tsx (Document Management)
├── chat/page.tsx (RAG Chat)
├── visualizations/page.tsx (Charts & Visualizations)
├── benchmarks/page.tsx (Performance Benchmarks)
└── layout.tsx (Root Layout)

components/
├── Sidebar.tsx (Navigation)
├── Header.tsx (Page Header)
├── GlassCard.tsx (Reusable Container)
└── Button.tsx (Custom Button)
```

## Performance Optimizations

- Client-side components for interactivity
- Lazy data fetching with error fallbacks
- Optimized CSS with design tokens
- Minimal JavaScript bundle
- Responsive image loading

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Future Enhancements

- Real-time WebSocket updates for live metrics
- Export/import functionality
- Custom theme switching
- Advanced filtering in search results
- Batch document operations
- API key management dashboard
