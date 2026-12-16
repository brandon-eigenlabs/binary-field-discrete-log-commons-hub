---
id: vassilevskawilliams2012multiplying
title: "Vassilevska Williams (2012) — Multiplying matrices faster than Coppersmith-Winograd"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [harvey2021integer]
submissions: []
relations:
  - { rel: bounds, target: concepts/block-toeplitz-approximant-generalized-inverse.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: motivates, target: leads/rectangular-convexity-1445-over-138.md }
---

# Vassilevska Williams (2012) — Multiplying matrices faster than Coppersmith–Winograd

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Author:** Virginia Vassilevska Williams
- **Venue:** *Proceedings of the 44th Annual ACM Symposium on Theory of Computing (STOC 2012)*, pp. 887–898
- **Identifiers:** DOI `10.1145/2213977.2214056`
- **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1 & Section 5:** Establishes $\omega < 2.3727$ (and in particular the strict rational bound $\omega_{\mathbb{Q}} < 2.3729 < 19/8 = 2.375$ over $\mathbb{Q}$) by analyzing higher tensor powers of the Coppersmith–Winograd construction via the laser method.

## What Transfers vs. What Breaks Here

- **Transfers:** Unlike the Oct-2026 preprint [amanov2026polynomials](amanov2026polynomials.md), Vassilevska Williams (STOC 2012) is a landmark, peer-reviewed classical theorem universally admissible as a standard mathematical fact. Substituting $\xi_0 < 19/8$ into our continuous $\tau = 1/3$ Wronskian schedule directly proves the clean rational Pareto point **`(127/12, 25/3)`** without any `+ o(1)` exponent slack or `AVZ` dependency ([continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md)).
- **Breaks / Caveats:** Because the laser method yields asymptotic border-rank bounds, a fixed-tape deterministic proof must:
  1. Convert border rank to exact rational bilinear rank over $\mathbb{Q}$ (Bini's theorem + tensor powers), confirming existence of a single fixed base formula of exact rank $R$ on $m \times m$ matrices with $\log_m R < 19/8$.
  2. Enforce **uniformity** without non-uniform advice by enumerating rational bilinear formulas up to description length $\lfloor \log_2 \log_2(n + 4) \rfloor$ (which terminates in $o(n)$ bit time and guarantees all formula denominators are $< \log_2(n + 4) < 12c$, automatically coprime to every divisor of $L$ and every auxiliary prime $> 12c$).
