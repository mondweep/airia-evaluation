# MetaHarness smoke test

```bash
npx -y metaharness@0.4.25 testbot --template vertical:support --host claude-code
npx -y metaharness@0.4.25 score testbot
```

- Scaffolded 26 files in under a minute.
- Generated a default-deny MCP policy: [generated-mcp-policy.json](generated-mcp-policy.json).
- Generated Claude Code permissions that deny `rm` and `.env` reads: [generated-claude-settings.json](generated-claude-settings.json).
- Scorecard: harness fit 67, compile confidence 90, task coverage 98, tool safety 95, memory usefulness 38 (all /100); estimated cost $0.048 per run; 6/6 hard constraints met.

SWE-bench and other benchmark claims in the MetaHarness README were not reproduced, as they need paid model runs.
