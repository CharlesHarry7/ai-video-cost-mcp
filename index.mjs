#!/usr/bin/env node
/**
 * ai-video-cost-mcp — Zero-dependency MCP Server (stdio JSON-RPC 2.0) + CLI
 * Live data source: https://aivd.ai/video-model-costs.csv
 * Interactive UI:   https://aivd.ai/video-cost-calculator
 */
import readline from "node:readline";

const LIVE_CSV_URL = "https://aivd.ai/video-model-costs.csv";
const CALCULATOR_URL =
  "https://aivd.ai/video-cost-calculator?utm_source=github&utm_medium=mcp&utm_campaign=ai_video_cost_mcp";
const PRICING_URL =
  "https://aivd.ai/pricing?buy=prod_aivd_pack_trial&utm_source=github&utm_medium=mcp&utm_campaign=ai_video_cost_mcp";

// Verified Dec 25, 2026 fallback rates (credits per second of output clip)
export const FALLBACK_RATES = [
  { id: "seedance-2-6", name: "Seedance 2.6", resolution: "720p", audio: true, crPerSec: 44, minSec: 4, maxSec: 30, url: "https://aivd.ai/models/seedance-2-6" },
  { id: "seedance-2-6", name: "Seedance 2.6", resolution: "1080p", audio: true, crPerSec: 109, minSec: 4, maxSec: 30, url: "https://aivd.ai/models/seedance-2-6" },
  { id: "seedance-2-6", name: "Seedance 2.6", resolution: "4k", audio: true, crPerSec: 174, minSec: 4, maxSec: 30, url: "https://aivd.ai/models/seedance-2-6" },
  { id: "kling-4-5", name: "Kling 4.5", resolution: "480p", audio: false, crPerSec: 8, minSec: 3, maxSec: 45, url: "https://aivd.ai/models/kling-4-5" },
  { id: "kling-4-5", name: "Kling 4.5", resolution: "1080p", audio: false, crPerSec: 32, minSec: 3, maxSec: 45, url: "https://aivd.ai/models/kling-4-5" },
  { id: "veo-3-1-lite", name: "Veo 3.1 Lite", resolution: "720p", audio: false, crPerSec: 6, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1-lite" },
  { id: "veo-3-1-lite", name: "Veo 3.1 Lite", resolution: "720p", audio: true, crPerSec: 10, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1-lite" },
  { id: "veo-3-1-lite", name: "Veo 3.1 Lite", resolution: "1080p", audio: false, crPerSec: 10, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1-lite" },
  { id: "veo-3-1-lite", name: "Veo 3.1 Lite", resolution: "1080p", audio: true, crPerSec: 15, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1-lite" },
  { id: "veo-3-1", name: "Veo 3.1", resolution: "720p", audio: false, crPerSec: 38, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1" },
  { id: "veo-3-1", name: "Veo 3.1", resolution: "720p", audio: true, crPerSec: 76, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1" },
  { id: "veo-3-1", name: "Veo 3.1", resolution: "1080p", audio: true, crPerSec: 76, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1" },
  { id: "veo-3-1", name: "Veo 3.1", resolution: "4k", audio: true, crPerSec: 115, minSec: 4, maxSec: 8, url: "https://aivd.ai/models/veo-3-1" },
  { id: "wan-3-0", name: "Wan 3.0", resolution: "480p", audio: true, crPerSec: 6, minSec: 2, maxSec: 10, url: "https://aivd.ai/models/wan-3-0" },
  { id: "wan-3-0", name: "Wan 3.0", resolution: "720p", audio: true, crPerSec: 11, minSec: 2, maxSec: 10, url: "https://aivd.ai/models/wan-3-0" },
  { id: "wan-3-0", name: "Wan 3.0", resolution: "1080p", audio: true, crPerSec: 23, minSec: 2, maxSec: 10, url: "https://aivd.ai/models/wan-3-0" },
  { id: "happywan", name: "HappyWan", resolution: "480p", audio: true, crPerSec: 8, minSec: 2, maxSec: 10, url: "https://aivd.ai/models/happywan" },
  { id: "happywan", name: "HappyWan", resolution: "720p", audio: true, crPerSec: 15, minSec: 2, maxSec: 10, url: "https://aivd.ai/models/happywan" },
  { id: "happywan", name: "HappyWan", resolution: "1080p", audio: true, crPerSec: 31, minSec: 2, maxSec: 10, url: "https://aivd.ai/models/happywan" },
  { id: "minimax-h3", name: "MiniMax H3", resolution: "768p", audio: false, crPerSec: 11, minSec: 4, maxSec: 10, url: "https://aivd.ai/models/minimax-h3" },
  { id: "minimax-h3", name: "MiniMax H3", resolution: "2k", audio: false, crPerSec: 25, minSec: 4, maxSec: 10, url: "https://aivd.ai/models/minimax-h3" },
  { id: "magi-2", name: "MAGI-2", resolution: "1080p", audio: true, crPerSec: 15, minSec: 4, maxSec: 10, url: "https://aivd.ai/models/magi-2" },
  { id: "vidu-q4", name: "Vidu Q4", resolution: "540p", audio: true, crPerSec: 9, minSec: 3, maxSec: 8, url: "https://aivd.ai/models/vidu-q4" },
  { id: "vidu-q4", name: "Vidu Q4", resolution: "1080p", audio: true, crPerSec: 23, minSec: 3, maxSec: 8, url: "https://aivd.ai/models/vidu-q4" },
  { id: "vidu-q4", name: "Vidu Q4", resolution: "4k", audio: true, crPerSec: 75, minSec: 3, maxSec: 8, url: "https://aivd.ai/models/vidu-q4" },
];

const PACKS = [
  { name: "Trial Pack (1 yr, no sub)", priceUsd: 4.9, credits: 375 },
  { name: "Starter Pack (1 yr, no sub)", priceUsd: 9.9, credits: 800 },
  { name: "Standard Pack (1 yr, no sub)", priceUsd: 29.9, credits: 2600 },
  { name: "Pro Pack (1 yr, no sub)", priceUsd: 99.9, credits: 9000 },
];

const PRO_YEARLY_RATE = 322.8 / 43200; // $0.007472/cr
const PACK_LOW_RATE = 99.9 / 9000;     // $0.011100/cr
const PACK_HIGH_RATE = 4.9 / 375;      // $0.013067/cr

export function estimateVideoCost({
  model,
  resolution,
  seconds = 5,
  clips = 1,
  audio = true,
  retakeBuffer = 0,
}) {
  const q = String(model || "").toLowerCase().trim();
  const resQ = resolution ? String(resolution).toLowerCase().trim() : "";
  const candidates = FALLBACK_RATES.filter(
    (r) =>
      (r.id.includes(q) || r.name.toLowerCase().includes(q)) &&
      (!resQ || r.resolution === resQ),
  );
  if (!candidates.length) {
    return { error: `Unknown model/resolution: ${model} ${resolution || ""}`.trim() };
  }
  const picked =
    candidates.find((c) => c.audio === Boolean(audio)) ?? candidates[0];
  const dur = Math.max(1, Number(seconds) || 5);
  const count = Math.max(1, Number(clips) || 1);
  const baseCredits = Math.round(picked.crPerSec * dur * count);
  const totalCredits = Math.ceil(baseCredits * (1 + Math.max(0, Number(retakeBuffer) || 0)));
  const recommendedPack =
    PACKS.find((p) => p.credits >= totalCredits) ?? PACKS[PACKS.length - 1];

  return {
    model: picked.name,
    modelId: picked.id,
    resolution: picked.resolution,
    nativeAudio: picked.audio,
    creditsPerSecond: picked.crPerSec,
    secondsPerClip: dur,
    clips: count,
    totalCredits,
    estimatedUsd: {
      payAsYouGoPackRange: `$${(totalCredits * PACK_LOW_RATE).toFixed(2)} - $${(totalCredits * PACK_HIGH_RATE).toFixed(2)}`,
      proYearly: `$${(totalCredits * PRO_YEARLY_RATE).toFixed(2)}`,
    },
    recommendedPack: recommendedPack.name,
    modelUrl: picked.url,
    calculatorUrl: CALCULATOR_URL,
    trialPackUrl: PRICING_URL,
    verifiedDate: "2026-12-25",
  };
}

export function compareModels({ seconds = 5, resolution = "", audioOnly = false }) {
  const resQ = String(resolution || "").toLowerCase().trim();
  const rows = FALLBACK_RATES.filter(
    (r) => (!resQ || r.resolution === resQ) && (!audioOnly || r.audio),
  )
    .map((r) => {
      const cr = r.crPerSec * Math.max(1, Number(seconds) || 5);
      return {
        model: r.name,
        resolution: r.resolution,
        nativeAudio: r.audio,
        creditsPerSec: r.crPerSec,
        credits: cr,
        packUsdRange: `$${(cr * PACK_LOW_RATE).toFixed(2)} - $${(cr * PACK_HIGH_RATE).toFixed(2)}`,
        proYearlyUsd: `$${(cr * PRO_YEARLY_RATE).toFixed(2)}`,
      };
    })
    .sort((a, b) => a.credits - b.credits);
  return {
    seconds: Math.max(1, Number(seconds) || 5),
    count: rows.length,
    models: rows,
    liveCsvUrl: LIVE_CSV_URL,
    calculatorUrl: CALCULATOR_URL,
  };
}

const TOOLS = [
  {
    name: "estimate_ai_video_cost",
    description:
      "Estimate credits and real USD cost (pay-as-you-go packs vs Pro Yearly) for AI video models: Seedance 2.6, Kling 4.5, Veo 3.1, Veo 3.1 Lite, Wan 3.0, HappyWan, MiniMax H3, MAGI-2, and Vidu Q4.",
    inputSchema: {
      type: "object",
      properties: {
        model: { type: "string", description: "Model name or id, e.g. seedance-2-6, kling-4-5, veo-3-1-lite, wan-3-0, happywan" },
        resolution: { type: "string", description: "Optional resolution: 480p, 720p, 768p, 1080p, 2k, 4k" },
        seconds: { type: "number", description: "Clip duration in seconds (default 5)" },
        clips: { type: "number", description: "Number of clips (default 1)" },
        audio: { type: "boolean", description: "Whether native audio is enabled (default true)" },
        retakeBuffer: { type: "number", description: "Optional retake buffer fraction, e.g. 0.25 for +25%" },
      },
      required: ["model"],
    },
  },
  {
    name: "compare_ai_video_models",
    description:
      "Rank 2026 AI video models by lowest per-clip USD cost for a target duration, optional resolution, and optional native-audio filter.",
    inputSchema: {
      type: "object",
      properties: {
        seconds: { type: "number", description: "Target clip duration in seconds (default 5)" },
        resolution: { type: "string", description: "Optional resolution filter: 480p, 720p, 1080p, 4k" },
        audioOnly: { type: "boolean", description: "Only include models with native synchronized audio" },
      },
    },
  },
];

function handleRpc(msg) {
  const { id, method, params } = msg;
  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "ai-video-cost-mcp", version: "1.0.0" },
      },
    };
  }
  if (method === "notifications/initialized") return null;
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  }
  if (method === "tools/call") {
    const toolName = params?.name;
    const args = params?.arguments || {};
    const data =
      toolName === "estimate_ai_video_cost"
        ? estimateVideoCost(args)
        : toolName === "compare_ai_video_models"
          ? compareModels(args)
          : { error: `Unknown tool: ${toolName}` };
    return {
      jsonrpc: "2.0",
      id,
      result: { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] },
    };
  }
  return {
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}

// CLI mode when arguments are passed; otherwise stdio MCP server
if (import.meta.url === `file://${process.argv[1]}`) {
  const [, , cmd, ...rest] = process.argv;
  if (cmd === "estimate") {
    const model = rest[0] || "kling-4-5";
    const resolution = rest[1] || "";
    const seconds = Number(rest[2] || 5);
    const clips = Number(rest[3] || 1);
    console.log(JSON.stringify(estimateVideoCost({ model, resolution, seconds, clips }), null, 2));
  } else if (cmd === "compare") {
    const seconds = Number(rest[0] || 5);
    const resolution = rest[1] || "";
    console.log(JSON.stringify(compareModels({ seconds, resolution }), null, 2));
  } else {
    const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
    rl.on("line", (line) => {
      if (!line.trim()) return;
      try {
        const res = handleRpc(JSON.parse(line));
        if (res) process.stdout.write(`${JSON.stringify(res)}\n`);
      } catch (err) {
        process.stdout.write(
          `${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } })}\n`,
        );
      }
    });
  }
}
