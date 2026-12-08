# Airia evaluation

An evaluation of [Airia](https://airia.com/), an enterprise AI security, governance and orchestration platform, benchmarked against rUv's open-source stack (ruflo / claude-flow, agentic-flow, MetaHarness, AIDefence, ruvector) and placed in the wider market.

- **Report:** [report/report.md](report/report.md) (snapshot of the live Claude Doc, as of 8 December 2026)
- **Prompt-injection benchmark:** [benchmark/](benchmark/) — AIDefence run over 781 labelled prompts
- **MetaHarness smoke test:** [metaharness/](metaharness/)
- **Airia vs Zscaler and Airia vs RiskMandate:** head-to-head sections in the report
- **Shareable scroll-through page:** [site/index.html](site/index.html), a self-contained HTML version of the report (one section per screen)

## Headline findings

- Airia and rUv's stack solve different problems: Airia is a commercial control plane for governing AI company-wide; rUv's stack is MIT-licensed tooling for engineers building agents. In larger estates they can be combined.
- AIDefence is fast (sub-millisecond median) and precise (no false positives on deepset's benign prompts) but caught only 14% to 33% of attacks on public sets. Use it as a first filter, not a sole guardrail.
- Airia's guardrails were not tested hands-on (account needed). The report lists the trial tests to run.
