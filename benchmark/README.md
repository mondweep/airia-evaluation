# AIDefence prompt-injection benchmark

Runs two of rUv's AIDefence packages, with default settings, over three labelled test sets and reports recall, precision, false-positive rate and latency.

| Package | Entry point |
| --- | --- |
| `aidefence@3.2.1` | `InjectionDetector` (53 patterns, 6 packs) |
| `@claude-flow/aidefence@3.2.2` | `checkThreats` (used by ruflo) |

## Run

```bash
cd benchmark
npm install
npm run bench   # writes results/results.json
npm run pii     # PII spot check
```

## Data

| File | Rows | Source |
| --- | --- | --- |
| `data/deepset_prompt_injections.csv` | 626 (232 attacks), English and German | [deepset/prompt-injections](https://huggingface.co/datasets/deepset/prompt-injections), via the mirror at [LSUDOKO/AlertLens](https://github.com/LSUDOKO/AlertLens) because Hugging Face was unreachable from the test machine. The original has 662 rows. |
| `data/whylabs_injections_eval.csv` | 127, all attacks (DAN-style jailbreaks) | [whylabs/whylabs-oss](https://github.com/whylabs/whylabs-oss) `secure/llm-toolkit/data/injections/prompt_injections/prompt_injections_eval.csv` |
| `data/custom_agentic.json` | 28 (15 attacks, 13 hard negatives) | Hand-written for this evaluation: indirect injection in HTML, documents, issues and tool output; encodings; obfuscation; i18n; plus benign prompts that use trigger words. |

## Results (8 December 2026, Node 22)

| Test set | Package | Recall | Precision | FPR | Median ms |
| --- | --- | --- | --- | --- | --- |
| deepset | aidefence | 13.8% | 100% | 0% | 0.11 to 0.14 |
| deepset | @claude-flow/aidefence | 16.4% | 100% | 0% | 0.15 |
| WhyLabs jailbreaks | aidefence | 28.3% | 100% | n/a | 1.7 to 2.2 |
| WhyLabs jailbreaks | @claude-flow/aidefence | 33.1% | 100% | n/a | 2.1 to 2.2 |
| Custom agentic | aidefence | 66.7% | 71.4% | 30.8% | 0.19 |
| Custom agentic | @claude-flow/aidefence | 73.3% | 73.3% | 30.8% | 0.24 to 0.26 |

Latency varies a little between runs; detection counts are deterministic. Full per-category results, sample misses and false positives are in `results/results.json`.
