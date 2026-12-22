---
id: multi-translation-kummer-and-lv-decoding
title: "Lead (Option A): Multi-Translation Char-2 Kummer Polarities & Las Vegas Target Decoding Below q = n"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [howe2009jacobians, couveignes2009elliptic, couveignes2013fast, gonzalezhernandez2026kummer, dixon1982exact, lido2026provably, zhang2026binarydlog]
submissions: []
relations:
  - { rel: derives-from, target: negatives/genus-two-kummer-polarity-nullity-and-decoding-floor.md }
  - { rel: extends, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
---

# Lead (Option A): Multi-Translation Char-2 Kummer Polarities & Las Vegas Target Decoding Below $q = \Theta(n)$

> **Navigation:** [Home](../README.md) · [Direction 3 Obstructions](../negatives/genus-two-kummer-polarity-nullity-and-decoding-floor.md) · [Las Vegas Lead](las-vegas-self-contained-8-4-and-beyond.md)

## Core Hypothesis

Direction 3 ([genus-two-kummer-polarity-nullity-and-decoding-floor.md](../negatives/genus-two-kummer-polarity-nullity-and-decoding-floor.md)) already broke Barrier 1 for cyclic $d$-torsion ($q = O(n^{2/3})$) and discovered the exact **Characteristic-2 Kummer Polarity Factorization** (`21/21` exact mod-`127` relations on $\Pi(\mathbb{F}_{q^2})$), stalling only on two walls:
1. A single translation $D_0$ yields symmetric polarity matrix $A(D_0) - q I$ with exact $\mathbb{Q}$-nullity $\frac{q^2(q^2+1)}{2}$.
2. Deterministic Katz–Weil / Zhang Thm. 3.2 decoding over $\mathbb{F}_{q^2}$ forces $q = \Omega(n) \implies N = q^4 \ge n^4$.

**Option A probes the exact remaining crack:**
- **Exp A1:** Test whether stacking multiple translations $m D_0$ ($m = 1, 2, 3$), non-multiples $D' \in J_C(\mathbb{F}_q) \setminus \langle D_0 \rangle$, or $2$-torsion/isogeny twists breaks the $N/2$ $\mathbb{Q}$-nullity on $\Pi(\mathbb{F}_{q^2})$ (or whether $m \ge 2$ irreversibly blows up the variable set to $\mathbb{P}^2(\mathbb{F}_{q^{2m}})$).
- **Exp A2:** Test whether **unconditional Las Vegas randomized target decoding** (without heuristic smoothness or quasi-polynomial descent) can decode arbitrary $h \in \mathbb{F}_{q^d}^\times$ at $q = n^{2/3}$ (plain Dixon **`(16/3, 8/3)`**) or $q = n^{3/4}$ (plain Dixon **`(6, 3)`**).

## Stop Criteria
Promote to proof construction ONLY if BOTH Exp A1 yields exact rank $N-1 \bmod L$ on $\Pi(\mathbb{F}_{q^2})$ AND Exp A2 certifies an unconditional Las Vegas target-decoding threshold $\alpha < 1$; otherwise archive the exact multi-translation & decoding obstructions in Edition 011.
