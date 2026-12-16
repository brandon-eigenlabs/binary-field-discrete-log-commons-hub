---
id: kleinjung2021quasipoly
title: "Kleinjung & Wesolowski (2022) — Discrete logarithms in quasi-polynomial time in finite fields of fixed characteristic"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [waterhouse1969abelian, voloch1988cyclic]
submissions: []
relations:
  - { rel: motivates, target: concepts/elliptic-presentation-and-cm-existence.md }
  - { rel: motivates, target: concepts/quartic-circle-secant-pairing-mod-l2.md }
  - { rel: extends, target: overview/01-frontier-chronicle.md }
---

# Kleinjung & Wesolowski (2022) — Discrete logarithms in quasi-polynomial time in finite fields of fixed characteristic

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Thorsten Kleinjung, Benjamin Wesolowski
- **Venue:** *Journal of the American Mathematical Society* 35(2), pp. 581–624 (2022); preprint arXiv:`1906.10668` (June 2019, rev. Nov 2019)
- **Identifiers:** DOI `10.1090/jams/985` · arXiv `1906.10668`
- **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorem 1.1 & Section 2:** Proves unconditionally that discrete logarithms in $\mathbb{F}_{p^n}^\times$ (fixed characteristic $p$) can be computed in expected quasi-polynomial time $(p^n)^{2 \log_2 n + O(1)}$ by constructing an **elliptic-curve field presentation** where Frobenius acts by translation on an ordinary elliptic curve $E/\mathbb{F}_q$ (with $q \approx n^2$) via an isogeny, eliminating the heuristic smoothness assumptions of Joux and Barbulescu–Gaudry–Joux–Thomé.

## What Transfers vs. What Breaks Here

- **Transfers:** The core elliptic-presentation architecture — embedding $\mathbb{F}_{q^d}$ via the $x$-coordinate $\alpha = x(P)$ of a point whose $q$-power Frobenius translates by an order-$d$ rational point $Q \in E(\mathbb{F}_q)$ — transfers directly into Zhang's deterministic polynomial-time framework ([elliptic-presentation-and-cm-existence.md](../concepts/elliptic-presentation-and-cm-existence.md)).
- **Breaks / Caveats:** Kleinjung–Wesolowski relies on randomized degree-2 descent trees yielding super-polynomial (quasi-polynomial) expected complexity, so it cannot directly yield a deterministic polynomial-time worst-case fixed-tape bound under `rules.md`.
