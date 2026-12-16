---
id: amanov2026polynomials
title: "Amanov, van den Berg & Zuiddam (2026) — Multiplying matrices via polynomials: exposition and barriers"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [vassilevskawilliams2012multiplying, legall2012rectangular]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: concepts/two-adic-bitstream-and-mixed-plane-lifts.md }
  - { rel: motivates, target: leads/unbalanced-mixed-plane-cut-below-66-over-5.md }
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
---

# Amanov, van den Berg & Zuiddam (2026) — Multiplying matrices via polynomials: exposition and barriers

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Alimzhan Amanov, Maxim van den Berg, Jeroen Zuiddam (University of Amsterdam)
- **Venue:** arXiv preprint `arXiv:2610.30054 [cs.CC]` (October 21, 2026)
- **Identifiers:** arXiv `2610.30054` · [arXiv abstract](https://arxiv.org/abs/2610.30054)
- **Transfer Status:** `context-only` *(DO NOT cite as an unproved external premise under `binary-dlog-validity-v1`)*

## Key Locators & Claims

- **Theorems 1.1 and 1.2 (p. 2):** Analyzes polynomial-multiplication degenerations via Strassen's asymptotic spectrum duality to give **$\omega_{\mathbb{F}} \le 9/4 = 2.25$**, dual exponent **$\alpha_{\mathbb{F}} \ge 1/2$**, and the closed-form rectangular matrix-multiplication upper bound

$$f(a, b, c) = u + v + \frac{\max\bigl(0,\; (u + v)w - u v\bigr)^2}{4 u v w}, \qquad (u \ge v \ge w \text{ sorted } a, b, c).$$

## What Transfers vs. What Breaks Here

- **Transfers (Indirectly via Granted Premises):** Zhang v1.3 Sections 14–21 rely directly on `AVZ` Theorems 1.1–1.2 to derive `R14 = (66/5, 4)` and `K = (9.6618, 8.486)`. When a Yukon submission calls `R14` or `K` as an explicit black-box premise granted in `rules.md`, the `AVZ` dependence is encapsulated inside the granted premise.
- **Breaks / CRITICAL VERIFIER CAUTION:** Under `binary-dlog-validity-v1`, the hosted judge (`gpt-6-astra`) **cannot retrieve external web pages or PDFs** and explicitly **rejects any nonstandard unproved premise beyond `D, S, R14, K`**. Because `arXiv:2610.30054` is an October 2026 preprint (outside classical textbook knowledge), any white-box submission that modifies Zhang's Sections 14–21 and invokes `AVZ` without supplying a complete self-contained proof of Theorem 1.2 inside `submission/proof.md` risks outright rejection!
  - This is why our primary active lead [continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md) replaces `AVZ` completely with classical STOC 2012 $\omega_{\mathbb{Q}} < 19/8$ ([vassilevskawilliams2012multiplying](vassilevskawilliams2012multiplying.md)).
  - Conversely, our unbalanced mixed-plane cut ([unbalanced-mixed-plane-cut-below-66-over-5.md](../leads/unbalanced-mixed-plane-cut-below-66-over-5.md), lowering `66/5 = 13.2` to `40/3 - (5 - sqrt(13))/9 ≈ 13.1784`) is explicitly tagged `proof-obligation` pending a compact self-contained proof of `AVZ`.
