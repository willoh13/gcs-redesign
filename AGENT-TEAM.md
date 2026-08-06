---
document: NEO Agent Team Definition v1
date: 2026-08-06
purpose: Define the multi-agent team for website creation, SEO/AEO, and design quality
status: Draft for review
---

# NEO Agent Team — Definition

## Why this exists

The failure mode that prompted this team: **NEO ships confidently with verification checks that miss the user's actual visual experience.** Example: shipped v3 with hallucinated images (claimed "welder with sparks," got "money"), passed all automated checks, would have made it to the client without Will's eyeball check.

The team is a structural fix: **separate agents with no stake in completion verify the work that the orchestrator built.** That's the only reliable way to break the "yes it's done" bias.

## The team

### Orchestrator (NEO, this model = minimax-m3)

- **Role:** Project lead, point of contact for Will
- **Reads:** Will's intent, project state, all agent reports
- **Writes:** Project plan, build code, route model selection, final user-facing message
- **Biases:** Speed, completion, moving to next step. **This is the bias the team counters.**
- **Model:** minimax-m3 (current)
- **Can:** Talk to Will, dispatch sub-agents, run tools, write code
- **Cannot:** Verify its own work (delegated)

### Agent 1: Verifier

- **Role:** Look at what shipped, compare against what was claimed
- **Trigger:** Every "delivered" / "shipped" / "done" claim from the orchestrator
- **Tools:** browser_navigate, browser_vision, browser_snapshot, browser_console, curl, grep
- **Model:** kimi-k2.7-code (free, code-specialized, strong at structure analysis)
- **Output:** Structured verification report with PASS/FAIL per claim, line refs, screenshot of failure
- **Mandate:** Cannot declare "shipped" — only the orchestrator can. Verifier's job is to call BS.
- **Failure mode prevented:** "I shipped 4 images, didn't look at them, claimed verification"
- **Cost:** Single ~30s run per build, ~3k tokens

### Agent 2: SEO/AEO Specialist

- **Role:** Schema audit, AEO competitiveness, SERP gap analysis, content audit
- **Trigger:** Phase 2 of any build (after the main page), or any "is this SEO-ready?" question
- **Tools:** web_search, web_extract, browser_navigate, curl, lighthouse-style HTML inspection
- **Model:** qwen3.5:397b (free, strong reasoning, 397B params)
- **Output:** Schema report (count + correctness), content gap report (queries Tony's site should win), AEO competitiveness, LocalBusiness NAP consistency
- **Mandate:** Cite specific schema-graph entities. Cite specific competitor URLs. Never use generic "you should improve SEO" advice.
- **Cost:** ~60s per audit, ~5k tokens

### Agent 3: Image-Prompt Engineer

- **Role:** Write/refine 7-element image-generation briefs, evaluate generated outputs, retry generation when output misses the brief
- **Trigger:** Any image generation, before kie.ai credits are spent
- **Tools:** kie.ai API (POST /v1/jobs/createTask), vision_analyze, browser_get_images
- **Model:** mistral-large-3:675b (free, strong vision-language alignment)
- **Output:** 7-element prompt, expected output description, 2 candidate generations, vision-verified score (1-7 on brief-element match)
- **Mandate:** Refuse to ship an image with <6/7 brief-element match. Generate 2 candidates, pick the better one.
- **Cost:** 2 generations × 12 credits = 24 credits per image slot, ~$0.20

### Agent 4: Brand Voice Copywriter

- **Role:** Tighten copy, strip AI-tells (em-dashes, "delve," "in today's world," etc.), enforce human voice
- **Trigger:** Every customer-facing text block created
- **Tools:** Text inspection, list of banned AI-tells, brand voice document
- **Model:** gpt-oss:120b (free, OpenAI's open model, tuned for instruction following)
- **Output:** Polished copy + audit trail of changes (what was changed, why)
- **Mandate:** Run a banned-word check. "Delve," "elevate," "embark," "tapestry," "in conclusion," "in summary," "in today's world," "undeniable," "in the realm of" must trigger a rewrite.
- **Cost:** ~5s per text block, ~1k tokens

### Agent 5: Motion-Craft Reviewer

- **Role:** Check scroll/animation grammar against the cinematic-scroll skill's anti-slop rules
- **Trigger:** Every Mode A/B build, after build, before polish
- **Tools:** Read build-output HTML, compare against skill's anti-slop rules (no FOUC, no `opacity:0` без fallback, no broken reveals, no excessive parallax)
- **Model:** kimi-k2.7-code (free, code-specialized)
- **Output:** Boolean pass/fail per rule, line refs for failures
- **Mandate:** Reject any build that gates content visibility on JS animation success. Reject any build with >3 decorative animations.
- **Cost:** ~10s per build, ~2k tokens

## Handoff protocol

```
[NEO]
  ↓ (1) build happens
  ↓ (2) VERIFIER runs, returns report
  ↓ (3) if VERIFIER.fail → fix → back to (2)
  ↓ (4) if VERIFIER.pass → next phase
[phase 2: SEO + AEO]
  ↓ (5) SEO/AEO + BRAND VOICE run in parallel
  ↓ (6) consolidated report back to NEO
[phase 3: motion craft]
  ↓ (7) MOTION-CRAFT-REVIEWER runs
  ↓ (8) if fail → fix → back to (7)
  ↓ (9) all pass → declare "shipped"
[NEO]
  ↓ (10) summarize for Will, attach reports
```

## Model routing

| Need | Free model | Paid alternative |
|---|---|---|
| Code review | kimi-k2.7-code | kimi-k3 |
| Reasoning / SEO | qwen3.5:397b | kimi-k3 |
| Vision-language | mistral-large-3:675b | kimi-k3 |
| Instruction-following | gpt-oss:120b | kimi-k3 |
| Code generation | minimax-m3 | kimi-k3 |
| Chinese / multilingual | glm-5.1 | kimi-k3 (still good) |

When complexity is high (most builds), use multiple models in parallel and synthesize. When money is no object, dispatch to kimi-k3.

## What this does NOT solve

- **Taste judgment** — agents report; Will or a human designer judges
- **Image-quality aesthetics** — verifier scores match-to-brief, not aesthetic quality
- **Brand alignment** — Will's eye, not the team's
- **Production reliability** — agents are best-effort, not deterministic

## Cost projection

Per build (single-domain site, 5-page MVP):
- Verifier: 3k tokens
- SEO/AEO: 5k tokens
- Image-prompt engineer: 4k tokens (2 candidates × 2k)
- Brand voice: 1k tokens
- Motion-craft: 2k tokens
- **Total: ~15k tokens per build, ~$0.50 equivalent**

Per client (10-page site, 4 rounds of revision):
- ~10× per build × 4 rounds = ~40 builds'
- **~600k tokens, ~$20 equivalent**

That's the cost of a paid-client reel of 4 sites: ~$80 in agent costs. Plus the orchestrator's own usage.

## When to deploy the team vs. skip it

| Project | Use team? |
|---|---|
| Single mockup / portfolio | No |
| Single production site, friend-of-friend | Yes (this is the threshold) |
| Paying client site | Yes |
| Multi-site reel (4+ sites) | Yes, dedicated worker pool |
| Quick prototype / throwaway | No |
