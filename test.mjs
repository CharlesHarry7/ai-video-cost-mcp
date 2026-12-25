import assert from "node:assert/strict";
import { compareModels, estimateVideoCost } from "./index.mjs";

const kling = estimateVideoCost({ model: "kling-4-5", resolution: "1080p", seconds: 5, clips: 2 });
assert.equal(kling.totalCredits, 320);
assert.equal(kling.creditsPerSecond, 32);

const seedance = estimateVideoCost({ model: "seedance-2-6", resolution: "720p", seconds: 5 });
assert.equal(seedance.totalCredits, 220);

const veoLite = estimateVideoCost({ model: "veo-3-1-lite", resolution: "1080p", seconds: 4, audio: true });
assert.equal(veoLite.totalCredits, 60);

const audioRank = compareModels({ seconds: 5, resolution: "1080p", audioOnly: true });
assert.ok(audioRank.count >= 4);
assert.equal(audioRank.models[0].creditsPerSec, 15); // Veo 3.1 Lite & MAGI-2

console.log("ALL_MCP_TESTS_PASSED");
