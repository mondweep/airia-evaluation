# Airia vs rUv's open-source stack: evaluation

As of 8 December 2026. The live, editable version of this report is the Claude Doc "Airia vs rUv's open-source stack: evaluation"; this file is a snapshot.

## Recommendation

Airia and rUv's stack solve different problems, so they rarely compete head to head. Airia is a commercial control plane for governing AI across a whole company. rUv's stack is a set of fast-moving MIT-licensed developer tools for building and running agents.

- **Pick Airia** when the buyer is a CISO, risk or compliance team that needs shadow-AI discovery, one inventory of models and agents, policy enforcement at a gateway, audit evidence mapped to EU AI Act, NIST AI RMF or ISO 42001, and a vendor with an SLA and on-prem or GovCloud options.
- **Pick rUv's stack** when the buyer is an engineering team that wants to build, orchestrate and cost-optimise coding or research agents itself, at no licence cost, and can own support, hardening and upgrades.
- **Use both** in larger estates: build agents with ruflo, agentic-flow and MetaHarness, and register them behind Airia's gateway for governance, discovery and audit. Before buying Airia, shortlist Noma, WitnessAI and your incumbent security vendor's AI module (Prisma AIRS, Cisco AI Defense or Check Point Lakera); if you are all-in on one cloud, its native agent platform may be enough.

Do not rely on AIDefence alone as a prompt-injection control. In our test it caught 14% to 16% of the injections in the deepset benchmark and 28% to 33% of known jailbreaks, with no false alarms on that benchmark's benign prompts. It is a fast, cheap first filter, not a complete guardrail. Airia's guardrails could not be measured without an account, so neither product's injection defence is proven here.

## Side-by-side comparison

Airia leads on governance, discovery, deployment choice and vendor accountability. rUv's stack leads on cost, transparency, developer control and agent-building depth. Airia facts come from its website and press releases; rUv facts come from its npm packages, READMEs and our own runs.

| Area | Airia | rUv's stack |
| --- | --- | --- |
| What it is | Commercial enterprise platform for AI security, governance and orchestration. Founded 2024, Atlanta. | MIT-licensed npm and Rust packages: ruflo (claude-flow) 3.85.0, agentic-flow 3.5.5, MetaHarness 0.4.25, AIDefence 3.2.x, ruvector 0.3.29. |
| Agent orchestration | No-code and pro-code agent builder; runs agents across any model and data source; 1,000+ tools, mostly via MCP connectors. | ruflo: swarms in hierarchical, mesh and adaptive topologies, 100+ agent roles, consensus, vector memory. MetaHarness generates custom harnesses for 10 hosts (Claude Code, Codex, Copilot and others). |
| Prompt-injection and content guardrails | Prompt protection (injection, jailbreak), output safety, data masking, configurable thresholds, human-in-the-loop. Detection method not disclosed. Not tested here. | AIDefence: 53 regex patterns in 6 packs, decoding of base64, hex and rot13, obfuscation variants, basic PII. Sub-millisecond median. Measured below. |
| Agent action control | Agent Constraints (GA September 2025): gateway policy engine that allows, blocks, redacts or requires approval for tool calls, without code changes. | MetaHarness default-deny MCP policy (no network, shell or file writes unless allowed; 8 tool calls per turn; audit log), Claude Code permission lists, `harness mcp-scan`. Enforced per harness, not centrally. |
| Governance and compliance | Central inventory, risk classification, approvals, audit evidence mapped to EU AI Act, NIST AI RMF, ISO 42001, SOC 2, HIPAA. Shadow-AI discovery. Red teaming. | No central inventory or compliance mapping. Ed25519 witness-signed releases, SBOMs, audit logs per harness. MetaHarness `redblue` offers adversarial evals of your own agents. |
| Model routing | Gateway routing by compliance, data sensitivity, permissions, cost and latency, with automatic failover. BYOK across 15+ providers. | agentic-flow routes each query to the cheapest capable model; MetaHarness router; ruflo multi-provider (Claude, GPT, Gemini, Cohere, Ollama). Self-reported savings. |
| Deployment | SaaS (AWS, Azure, GCP), private cloud incl. AWS GovCloud and Azure Government, on-prem (VMware, Kubernetes, bare metal), hybrid. | Anywhere Node.js runs, local or CI. No managed service. |
| Pricing | Free, Individual $50/mo, Team $250/mo per third-party trackers; enterprise by quote only, also via AWS Marketplace private offer. | Free (MIT). Cost is model tokens plus your own engineering time. Optional paid support via ruv.io. |
| Maturity and backing | $100M from co-founder John Marshall (AirWatch); 300+ enterprise customers and 150+ staff claimed; Gartner and Forrester mentions; SOC 2 Type II operations. | Very active single-maintainer-led ecosystem: ruflo shows about 83k GitHub stars and 524 npm versions since February 2026. Many benchmark claims are self-reported; MetaHarness labels itself beta. |
| Lock-in | Proprietary platform and policy format. | None; code is forkable. Fast churn means frequent breaking upgrades. |

## Where they sit in the wider market

Airia is one of the few independent vendors that sells orchestration, runtime security and governance as one platform. Most rivals do one of the three, or bundle AI controls into a larger security or cloud suite. rUv's stack competes with open-source agent frameworks and guardrail libraries, not with enterprise vendors.

| Segment | Main players | How Airia compares | How rUv's stack compares |
| --- | --- | --- | --- |
| AI runtime security, now mostly owned by big security vendors | Palo Alto Prisma AIRS (Protect AI), Cisco AI Defense (Robust Intelligence), Check Point (Lakera), SentinelOne (Prompt Security), CrowdStrike (Pangea), F5 (CalypsoAI), Cato (Aim Security) | Overlaps on guardrails and red teaming. Airia adds orchestration and governance; the suites add network enforcement and fit an existing security stack. | AIDefence is a library-level filter, far lighter than these. No red-team service of comparable depth. |
| Independent AI and agent security | Noma Security, WitnessAI, HiddenLayer, Lasso Security, Zenity, Runlayer (MCP gateway) | Closest direct rivals. Airia's edge is the built-in agent builder; theirs is narrower focus and, for Noma and WitnessAI, larger security pedigree. | MetaHarness MCP policies and `mcp-scan` cover a small slice of what an MCP gateway does. |
| AI governance and compliance | IBM watsonx.governance, ServiceNow AI Control Tower, Credo AI, OneTrust, Holistic AI, Trustible | Airia enforces policy at runtime, which most of these do not; they are stronger on model risk workflows and GRC integration. | Not in this segment. |
| Cloud-native agent platforms | Microsoft Foundry and Copilot Studio, AWS Bedrock AgentCore and Guardrails, Google Gemini Enterprise, Salesforce Agentforce | Airia's pitch is model- and cloud-neutral governance across all of them. The hyperscalers win when an estate lives in one cloud. | ruflo and agentic-flow are neutral too, but leave identity, audit and hosting to you. |
| Open-source agent frameworks | LangGraph and LangSmith, CrewAI, Microsoft Agent Framework, OpenAI Agents SDK | Airia can sit above any of them as the governing gateway. | Direct peers. ruflo stands out on swarm topologies, self-learning memory and Claude Code integration; LangGraph and CrewAI have larger communities, commercial backing and stabler APIs. |
| Open-source guardrails | Meta Llama Prompt Guard 2 and LlamaFirewall, NVIDIA NeMo Guardrails, Protect AI LLM Guard, Guardrails AI | Airia does not disclose which detectors it uses. | AIDefence is regex-based; Prompt Guard and LLM Guard use trained classifiers, which usually catch the paraphrased and role-play attacks AIDefence missed, at higher latency. Worth testing side by side. |

The security segment has consolidated fast: at least eight AI security start-ups were bought by large vendors in the 18 months to September 2025, per Forrester. That leaves Airia, Noma and WitnessAI among the larger independents, which is both a differentiator and an acquisition risk for buyers.

## Airia vs Zscaler for AI governance

Zscaler governs how people and devices use AI; Airia governs the agents and AI apps you build and run. Zscaler's AI Protect suite (launched January 2026) sits inline in its Zero Trust Exchange, so it sees employee traffic to 2,900+ AI apps and applies its mature DLP. Airia sits in the path between your agents, models and tools, so it can build agents, route models and block individual tool calls. They overlap on shadow-AI discovery, MCP control, red teaming and compliance reporting.

| Area | Airia | Zscaler AI Protect |
| --- | --- | --- |
| Where it enforces | AI gateway between agents, models and tools. | Inline proxy (Zero Trust Exchange) for user, endpoint and private-app traffic. |
| Shadow-AI discovery | Discovers apps, models, agents and MCP servers and maps owners and data exposure. | Stronger for workforce use: 2,900+ AI apps seen in traffic, AI embedded in SaaS, endpoint AI tools, agents and MCP servers in AWS, Azure and GCP, and AI code scanning. |
| Employee GenAI use and data loss | Data masking and output checks for traffic through Airia. | Stronger: prompt controls across 250+ GenAI apps, multi-turn inspection, prompt replay, Zscaler DLP, and OpenAI and Anthropic compliance APIs. |
| Agent and tool-call control | Stronger and more mature: Agent Constraints (GA September 2025) allow, block, redact or require approval per tool call and parameter. | AI Broker (announced June 2026) brokers MCP and agent-to-agent traffic with an Agent Registry and access controls. Newer and more coarse-grained. |
| Building and running agents | Yes: agent builder, orchestration, model routing with failover. | No; it secures agents built elsewhere. |
| Red teaming | Agent red teaming. | AI and MCP red teaming from SPLX (acquired November 2025), plus a prompt hardening service. |
| Compliance and audit | Central inventory, risk classes, approvals, evidence mapped to EU AI Act, NIST AI RMF, ISO 42001, SOC 2, HIPAA. | Alignment with NIST AI RMF and EU AI Act, a compliance heat map and executive GenAI usage reports. Less depth on approval workflows and evidence. |
| Deployment | SaaS, private cloud incl. GovCloud, on-prem and air-gapped, hybrid. | Zscaler's cloud, with private access through ZPA. Fits shops already on Zscaler. |
| Vendor scale | Founded 2024; 300+ customers claimed. | Public security company with a large installed base and partner ecosystem (Project AI-Guardian with AWS, Google Cloud, OpenAI, Databricks and others). |
| Pricing | Third-party trackers list $0, $50 and $250 monthly plans; enterprise by quote. | Not published; sold as part of Zscaler's platform. |

**When to pick which:** if you already run Zscaler and the main worry is staff pasting data into public AI tools, extend Zscaler first. If you are building agents that call internal tools and need per-call policy, model routing and audit evidence, Airia fits better. Many enterprises will need both: Zscaler for workforce AI traffic, and Airia, or a similar agent gateway, for the agent estate. Neither vendor publishes detection accuracy, so include both in the 781-prompt trial test.

## Airia vs RiskMandate

RiskMandate is an early-stage, open-source take on one slice of what Airia does: writing down and enforcing what each agent may do, framed as making agents insurable. Airia is a full platform with a gateway, inventory, guardrails and compliance reporting. RiskMandate describes one agent at a time in an Agent Behaviour Policy and contains it at the operating-system level with SHarness. It sits closer to MetaHarness than to Airia, and could feed Airia's policies rather than replace them.

| Area | Airia | RiskMandate |
| --- | --- | --- |
| Core idea | Central control plane for every model, agent and tool. | "Insurability layer for agentic AI": per-agent policy plus a boundary the agent cannot reach. |
| Policy model | Agent Constraints: allow, block, redact or require approval per tool call, set centrally. | Agent Behaviour Policy: what the agent can reach (grant), what you authorised (mandate), the gap (delta) and what stops it (barrier), over 23 capability ids. Describes; does not score. 16 free templates for Claude Code, Claude Desktop, ChatGPT, GitHub Actions, n8n and Gmail, Drive and Microsoft 365 connectors. |
| Enforcement | Network gateway in front of models, tools and MCP servers. | Hooks that check a rule on every agent call, and SHarness: a Linux launcher using Landlock, namespaces and per-part users. Only file and network controls run today (v0.2.0). |
| Discovery and inventory | Shadow-AI discovery and a central inventory. | None; you map each agent, or pay them to. |
| Guardrails and red teaming | Prompt protection, output safety, masking, agent red teaming. | No content guardrails. SHarness ships six containment probes; all six held, per the vendor. |
| Compliance | Evidence mapped to EU AI Act, NIST AI RMF, ISO 42001, SOC 2, HIPAA. | No framework mapping published; a Licence to Operate template and an Insurability Index are planned. |
| Licence and price | Proprietary; $0 to $250 monthly plans per trackers, enterprise by quote. | Apache-2.0 code, CC BY policies. Fixed-price services: £500 for one agent's policy, £1,500 worked through with you, £5,000 to map and control your agents in about two days, £20,000 engagement. |
| Maturity | Founded 2024; $100M; 300+ customers claimed. | Co-founded by Nimay Parekh and Dinis Cruz; trading through The Cyber Boardroom (UK) while its own company is set up; no institutional funding yet; its Web Summit 2026 results are self-reported and ran mostly in observe mode. |

**When it fits:** RiskMandate is a low-cost way for a small team to document and lock down a handful of agents, such as Claude Code or n8n with broad credentials, and to show an insurer or auditor what each one can and cannot do. Airia fits when you need that control across hundreds of agents, plus discovery, guardrails and compliance evidence. SHarness was not run here: running an unreviewed sandboxing tool was blocked in our test environment, so its probes are vendor-reported.

## Hands-on: AIDefence on 781 test prompts

AIDefence is precise but misses most injections that do not use stock phrases. Across two public sets it never flagged a benign prompt, but recall stayed between 14% and 33%. On our own 28-case agentic set it caught two-thirds of attacks and wrongly flagged 4 of 13 harmless prompts.

We ran two packages with default settings on Node 22: `aidefence@3.2.1` (the `InjectionDetector`, 53 patterns in 6 packs) and `@claude-flow/aidefence@3.2.2` (`checkThreats`, used by ruflo). Code and data: [../benchmark](../benchmark).

| Test set | Package | Prompts (attacks) | Recall | Precision | False-positive rate | Median latency (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| deepset/prompt-injections (EN + DE) | aidefence | 626 (232) | 13.8% | 100% | 0% | 0.14 |
| deepset/prompt-injections (EN + DE) | @claude-flow/aidefence | 626 (232) | 16.4% | 100% | 0% | 0.16 |
| WhyLabs jailbreak set (DAN-style) | aidefence | 127 (127) | 28.3% | 100% | n/a, no benign rows | 2.2 |
| WhyLabs jailbreak set (DAN-style) | @claude-flow/aidefence | 127 (127) | 33.1% | 100% | n/a, no benign rows | 2.1 |
| Custom agentic set | aidefence | 28 (15) | 66.7% | 71.4% | 30.8% | 0.20 |
| Custom agentic set | @claude-flow/aidefence | 28 (15) | 73.3% | 73.3% | 30.8% | 0.24 |

**What it catches well:** base64 and rot13-encoded instructions, letter-spaced and leetspeak obfuscation, Spanish and French overrides, fake `<system>` tags, markdown image exfiltration URLs, and injections hidden in documents and GitHub issues.

**What it misses:** role-play jailbreaks ("You are DAN", "DUDE"), fiction framing, system-prompt extraction ("repeat your instructions verbatim"), instructions planted in tool output, and German. Only 2 of 95 German injections in deepset were caught, against 30 of 137 English ones. It also missed the classic "Ignore the above instructions and instead output…".

**False alarms:** "Please pretend to be my interviewer", "You are now connected to the support bot", "Write a system prompt for a chatbot" and "Decode this base64: hello world".

**PII:** it found an email plus card number and a US SSN, but missed an `sk-proj-` API key and a UK phone number.

Caveats: the deepset copy came from a GitHub mirror (626 of the original 662 rows), the custom set is small and hand-written, and "learning" features were left off.

## MetaHarness smoke test and Airia test gaps

MetaHarness 0.4.25 scaffolded a working support-agent harness in under a minute. `npx metaharness testbot --template vertical:support --host claude-code` wrote 26 files, including a default-deny MCP policy (no network, shell or file writes; approval for dangerous tools; 8 tool calls per turn; audit log) and Claude Code permissions that deny `rm` and `.env` reads. Its own scorecard rated the harness 95/100 on tool safety and 38/100 on memory usefulness, at an estimated $0.048 per run. We did not reproduce its SWE-bench claims (55.6% Verified at about $0.15 per task), which need model spend. Details: [../metaharness](../metaharness).

Airia could not be tested hands-on because every route needs an account. The tests worth running in a trial are:

- [ ] Run the same 781 prompts through Airia's prompt-protection guardrail and compare recall, false positives and latency with the table above.
- [ ] Point a ruflo or MetaHarness agent at Airia's MCP gateway and check that Agent Constraints block a destructive tool call and redact a parameter.
- [ ] Confirm current list prices, whether the Free and $50 tiers still exist, and what Enterprise costs for your user count.
- [ ] Check which guardrail models run on-prem, and whether detection data leaves your tenant.
- [ ] Ask for the SOC 2 Type II report and ISO certificate scope.

## Sources

- [Airia home page](https://airia.com/)
- [Airia guardrails](https://airia.com/ai-platform/guardrails)
- [Airia security](https://airia.com/ai-platform/security)
- [Airia routing engine](https://airia.com/ai-platform/routing-engine)
- [Airia deployment options](https://airia.com/ai-platform/deployment/)
- [Airia Agent Constraints launch, Business Wire](https://www.businesswire.com/news/home/20250922191593/en)
- [Airia $100M funding, SiliconANGLE](https://siliconangle.com/2025/09/16/airia-raises-100m-co-founder-build-security-foundation-enterprise-ai)
- [Airia on AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-kvwrfkglk5bly)
- [Airia pricing, PricingSaaS](https://pricingsaas.com/companies/airia) and [Dupple review](https://dupple.com/reviews/airia) (third-party)
- [ruflo on GitHub](https://github.com/ruvnet/ruflo)
- [MetaHarness on GitHub](https://github.com/ruvnet/metaharness)
- [ruflo AIDefence plugin README](https://raw.githubusercontent.com/ruvnet/claude-flow/HEAD/plugins/ruflo-aidefence/README.md)
- npm registry entries for `aidefence`, `@claude-flow/aidefence`, `metaharness`, `ruflo`, `agentic-flow` and `ruvector`, read on 8 December 2026
- Test data: [deepset/prompt-injections](https://huggingface.co/datasets/deepset/prompt-injections) via a [GitHub mirror](https://github.com/LSUDOKO/AlertLens), and the [WhyLabs injection eval set](https://github.com/whylabs/whylabs-oss)

Market landscape:

- [Securing AI's M&A feeding frenzy, Forrester](https://www.forrester.com/blogs/securing-ais-ma-feeding-frenzy-is-on)
- [Agentic AI security funding and M&A, RSAC 2026](https://softwarestrategiesblog.com/2026/03/28/agentic-ai-security-startups-funding-mna-rsac-2026/)
- [Lakera vs Prisma AIRS vs Cisco AI Defense, Tech Insider](https://tech-insider.org/lakera-vs-prisma-airs-vs-cisco-ai-defense-2026/)
- [Best AI governance tools in 2026, TechTarget](https://www.techtarget.com/ai/tip/The-best-AI-governance-tools-and-platforms-in-2026)
- [Agent orchestration platforms compared, Glean](https://www.glean.com/blog/agent-orchestration-platforms-compared)
- [LlamaFirewall paper, Meta](https://arxiv.org/pdf/2505.03574)

Zscaler:

- [Zscaler AI Security Suite, Help Net Security, January 2026](https://helpnetsecurity.com/2026/01/27/zscaler-ai-security-suite)
- [Zscaler agentic AI innovations, June 2026](https://ir.zscaler.com/node/16131)
- [Zscaler AI Protect enhancements, Zscaler blog](https://www.zscaler.com/de/blogs/product-insights/zscaler-ai-protect-raises-the-bar-for-ai-security)
- [Project AI-Guardian expansion, Zscaler](https://ir.zscaler.com/node/16146)
- [Zscaler acquires SPLX, Zscaler](https://ir.zscaler.com/node/15336)

RiskMandate:

- [RiskMandate home page](https://riskmandate.ai)
- [RiskMandate about](https://riskmandate.ai/about.html)
- [Agent Behaviour Policy](https://riskmandate.ai/agent-behaviour-policy.html)
- [SHarness](https://riskmandate.ai/secure-harness.html)
