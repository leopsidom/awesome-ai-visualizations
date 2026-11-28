# AI Benchmark Leaders 2026 (2026 AI 基准榜首精选)

A concise, auto-playing Three.js 3D logo monolith showcase cycling through **12 distinct domain leaders** across the **2026 AI Model Benchmark Landscape** (curated as of Nov 2026 from **58** platforms via DuckDB). Each slide glides a sculpted glass-and-metal 3D monolith—featuring a custom geometric brand logo—into center spotlight while displaying a spacious **Top-1 Benchmark Card** on desktop (or merging seamlessly into a unified portrait 3D card on mobile).

Runs in **English** or **Simplified Chinese (简体中文)** (`?lang=zh`), renders with WebGL2 **4× MSAA** bloom + procedural studio IBL reflections + circular twinkling GLSL starfield, keeps all controls inside a non-overlapping collapsible split-pane panel (closed by default), and reserves mobile top status-bar safe space for unobstructed phone recordings.

![preview](docs/preview.svg)

## Run it

Needs a static HTTP server (ES modules + import map won't load over `file://`). From the repository root:

```bash
python3 -m http.server 8777
# open http://localhost:8777/scenes/ai-benchmark-awards/
# or   http://localhost:8777/scenes/ai-benchmark-awards/?lang=zh
# or   http://localhost:8777/scenes/ai-benchmark-awards/?slide=6  (jump directly to category 6)
```

Three.js r185 is loaded from unpkg via an import map. No `node_modules`, no bundler.

## 12 Domain Leaders (Top-1 Showcase)

1. **General & Multi-Benchmark Hubs** — **Artificial Analysis** (`1,000+ Active Models · #1 Most Tracked · 10 Suites`)
2. **Coding & Software Engineering** — **FrontierCode 2.0** (`Real OSS PR Mergeability · v2.0`)
3. **Agentic & Knowledge Work** — **AutomationBench** (`End-to-End Cross-SaaS Workflows`)
4. **Frontier Science & Research** — **Vals Science Index (v1)** (`BioMysteryBench + MysteryMechanism + Terminal-Bench-Science`)
5. **Cybersecurity** — **SEC-bench Pro** (`Self-Evolving CVE Discovery`)
6. **Multimodal Understanding** — **MKA (Multimodal Knowledge Agent)** (`200 Tasks · 10 Sectors · Climb WSR`)
7. **Technical Chart Understanding** — **Chartography** (`Complex Technical & Med Charts`)
8. **Human Preference Arena** — **LMArena** (`~82M est. Votes · $3.1B`)
9. **Infrastructure, Embeddings & Robotics** — **MLPerf** (`v6.0 · 2018–2026`)
10. **Legal AI & Law** — **Harvey LAB-AA v1.1** (`120 Private Tasks · 27 Models`)
11. **Computer-Use & Long-Horizon Labor** — **Agents' Last Exam (ALE v1.1)** (`13 Industries · 55 Fields · 1,400+ Tasks`)
12. **High-ROI Frontier Economic Labor** — **SemiAnalysis GDPx** (`206 Tasks · 11 Domains · ~12% Ceiling`)

## Controls & Shortcuts

| Key / Input | Action |
| :--- | :--- |
| Drag / Scroll / Pinch | Orbit and zoom around the 3D showcase carousel |
| Click flanking 3D card | Rotate that category monolith into center spotlight |
| `Space` | Play / pause auto-play gallery |
| `←` / `→` | Previous / next category |
| `H` | Collapse or expand the non-overlapping Control Panel |
| `R` | Restart from Category 01 |
| Hover bottom-right of canvas | Reveal quick **`⏸ Pause`** button |
