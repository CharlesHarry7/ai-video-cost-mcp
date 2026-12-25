# ai-video-cost-mcp

Zero-dependency **Model Context Protocol (MCP) server + CLI** for estimating real per-second & per-clip USD costs across leading 2026 AI video generators (**Seedance 2.6, Kling 4.5, Veo 3.1, Veo 3.1 Lite, Wan 3.0, HappyWan, MiniMax H3, MAGI-2, and Vidu Q4**).

Powered by verified live credit rates from **[aivd.ai/video-cost-calculator](https://aivd.ai/video-cost-calculator?utm_source=github&utm_medium=readme&utm_campaign=ai_video_cost_mcp)** and **[aivd.ai/video-model-costs.csv](https://aivd.ai/video-model-costs.csv)** (checked `2026-12-25`).

## Quick Start (MCP Server)

Add to **Claude Desktop**, **Cursor**, **Antigravity**, or **Codex** MCP config (requires Node 18+, zero `npm install`):

```json
{
  "mcpServers": {
    "ai-video-cost": {
      "command": "node",
      "args": ["/path/to/ai-video-cost-mcp/index.mjs"]
    }
  }
}
```

### Exposed MCP Tools
1. `estimate_ai_video_cost` — calculate exact credits, pay-as-you-go pack USD range (`$4.9–$99.9`, 1-year validity, no subscription), Pro Yearly USD cost, and recommended pack for any model, resolution, duration, clip count, and retake buffer.
2. `compare_ai_video_models` — rank models cheapest-first by duration, resolution (`480p`/`720p`/`1080p`/`4k`), and native synchronized audio support.

## Quick Start (CLI)

```bash
# Estimate 2 five-second 1080p Kling 4.5 clips
node index.mjs estimate kling-4-5 1080p 5 2

# Rank all 1080p models for a 5-second clip
node index.mjs compare 5 1080p
```

## Live 2026 Cost Snapshot (5-Second Clip)

| Model | Tier | Credits / Sec | 5s Credits | Pay-As-You-Go Pack ($99.9–$4.9) | Pro Yearly |
| --- | --- | ---: | ---: | ---: | ---: |
| **Wan 3.0** | 480p + audio | 6 cr/s | 30 cr | $0.33 – $0.39 | $0.22 |
| **Kling 4.5 (Draft)** | 480p | 8 cr/s | 40 cr | $0.44 – $0.52 | $0.30 |
| **HappyWan** | 480p + audio | 8 cr/s | 40 cr | $0.44 – $0.52 | $0.30 |
| **Veo 3.1 Lite** | 720p + audio | 10 cr/s | 50 cr | $0.56 – $0.65 | $0.37 |
| **Veo 3.1 Lite** | 1080p + audio | 15 cr/s | 75 cr | $0.83 – $0.98 | $0.56 |
| **MAGI-2** | 1080p + audio | 15 cr/s | 75 cr | $0.83 – $0.98 | $0.56 |
| **Wan 3.0** | 1080p + audio | 23 cr/s | 115 cr | $1.28 – $1.50 | $0.86 |
| **MiniMax H3** | 2K | 25 cr/s | 125 cr | $1.39 – $1.63 | $0.93 |
| **Kling 4.5 (Final)** | 1080p | 32 cr/s | 160 cr | $1.78 – $2.09 | $1.20 |
| **Seedance 2.6** | 720p + audio | 44 cr/s | 220 cr | $2.44 – $2.87 | $1.64 |
| **Veo 3.1 (Full)** | 1080p + audio | 76 cr/s | 380 cr | $4.22 – $4.97 | $2.84 |
| **Seedance 2.6** | 4K + audio | 174 cr/s | 870 cr | $9.66 – $11.37 | $6.50 |

- **Interactive Calculator (No Login):** [aivd.ai/video-cost-calculator](https://aivd.ai/video-cost-calculator?utm_source=github&utm_medium=readme&utm_campaign=ai_video_cost_mcp)
- **Full 60-Second Cost-Per-Minute Table:** [AI Video Cost Per Minute (2026)](https://aivd.ai/blog/ai-video-cost-per-minute-2026?utm_source=github&utm_medium=readme&utm_campaign=ai_video_cost_mcp)
- **Try All Models Without a Monthly Subscription:** [$4.9 Trial Pack (375 credits, 1-year validity, Alipay/WeChat Pay/Apple Pay/Cards)](https://aivd.ai/pricing?buy=prod_aivd_pack_trial&utm_source=github&utm_medium=readme&utm_campaign=ai_video_cost_mcp)
- **Companion Pricing Benchmark & Python CLI:** [CharlesHarry7/ai-video-pricing-benchmark](https://github.com/CharlesHarry7/ai-video-pricing-benchmark)
- **Companion Prompt Templates Repo:** [CharlesHarry7/ai-video-prompt-templates-2026](https://github.com/CharlesHarry7/ai-video-prompt-templates-2026)

## License

MIT
