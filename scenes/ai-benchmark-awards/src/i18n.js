// Lightweight EN / 简体中文 localization matching awesome-ai-visualizations conventions

export const STRINGS = {
  en: {
    pageTitle: "AI Benchmark Leaders 2026 — 3D Showcase",
    catPrefix: "CATEGORY",
    controlsOpen: "Controls",
    controlsHide: "Hide Panel",
    panelTitle: "Showcase Controls",
    close: "Close ✕",
    autoPlayDeck: "Auto-Play Gallery",
    playing: "PLAYING",
    paused: "PAUSED",
    prev: "← Prev",
    next: "Next →",
    play: "▶ Play",
    pause: "❚❚ Pause",
    secPerSlide: "Seconds Per Category",
    stageOptions: "Stage & Capture Options",
    loopOn: "Loop: ON",
    loopOff: "Loop: OFF",
    swayOn: "Camera Sway: ON",
    swayOff: "Camera Sway: OFF",
    bloomOn: "Glow Bloom: ON",
    bloomOff: "Glow Bloom: OFF",
    safePreviewOn: "Safe Bar: SHOWN",
    safePreviewOff: "Mobile Safe Bar",
    cleanRecOn: "Clean Recording: ON",
    cleanRecOff: "Clean Recording Mode",
    allSlides: "All 12 Categories",
    topBadge: "#1 CATEGORY LEADER",
    keyMetricLabel: "Key Metric",
    launchedLabel: "Launched",
    safeBarGuide: "Mobile Status-Bar Safe Zone (50px)",
    hoverPause: "⏸ Pause",
    hoverResume: "▶ Resume",
    langLabel: "Language / 语言",
  },
  zh: {
    pageTitle: "2026 AI 基准榜首精选 — 3D 展廊演示",
    catPrefix: "分类",
    controlsOpen: "控制面板",
    controlsHide: "收起面板",
    panelTitle: "展廊控制面板",
    close: "关闭 ✕",
    autoPlayDeck: "自动播放展廊",
    playing: "播放中",
    paused: "已暂停",
    prev: "← 上一页",
    next: "下一页 →",
    play: "▶ 继续播放",
    pause: "❚❚ 暂停",
    secPerSlide: "每个分类停留秒数",
    stageOptions: "舞台与录屏设置",
    loopOn: "循环播放：开",
    loopOff: "循环播放：关",
    swayOn: "镜头摆动：开",
    swayOff: "镜头摆动：关",
    bloomOn: "辉光特效：开",
    bloomOff: "辉光特效：关",
    safePreviewOn: "安全栏：开",
    safePreviewOff: "安全栏：关",
    cleanRecOn: "纯净录屏：开",
    cleanRecOff: "纯净录屏模式",
    allSlides: "全部 12 个分类榜首",
    topBadge: "#1 领域榜首",
    keyMetricLabel: "核心指标",
    launchedLabel: "发布于",
    safeBarGuide: "手机顶部安全栏留白安全区（50px）",
    hoverPause: "⏸ 暂停",
    hoverResume: "▶ 继续",
    langLabel: "语言 / Language",
  },
};

export function detectLang() {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "zh" || q === "en") return q;
  return "en";
}

export function pick(obj, lang) {
  if (obj && typeof obj === "object" && (lang in obj)) return obj[lang];
  return obj?.en ?? String(obj ?? "");
}
