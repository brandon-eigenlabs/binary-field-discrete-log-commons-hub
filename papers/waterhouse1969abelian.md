---
id: waterhouse1969abelian
title: "Waterhouse (1969) — Abelian varieties over finite fields"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: bounds, target: concepts/elliptic-presentation-and-cm-existence.md }
  - { rel: motivates, target: papers/voloch1988cyclic.md }
---

# Waterhouse (1969) — Abelian varieties over finite fields

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Author:** William C. Waterhouse
- **Venue:** *Annales scientifiques de l'École Normale Supérieure* (4) 2(4), pp. 521–560 (1969)
- **Identifiers:** DOI `10.24033/asens.1183` · [Numdam PDF](https://www.numdam.org/article/ASENS_1969_4_2_4_521_0.pdf)
- **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorem 4.1 (pp. 536–539):** Gives the complete classification of isogeny classes of elliptic curves over a finite field $\mathbb{F}_q$ ($q = p^a$) in terms of the Frobenius trace $t \in \mathbb{Z}$ in the Hasse interval $|t| \le 2\sqrt{q}$. In particular, whenever $\gcd(t, p) = 1$ (so in characteristic $2$, every odd integer $t$ with $|t| < 2\sqrt{q}$), there exists an **ordinary** elliptic curve $E/\mathbb{F}_q$ with $|E(\mathbb{F}_q)| = q + 1 - t$.

## What Transfers vs. What Breaks Here

- **Transfers:** For $q = s^2$ with $s \ge 32d$ and target order $m = 4d(\lfloor q/(4d) \rfloor + 1)$, the trace $t = q + 1 - m$ is odd and satisfies $|t| \le 4d < 2\sqrt{q}$, directly satisfying Theorem 4.1's hypothesis for an ordinary elliptic curve over $\mathbb{F}_q$.
- **Breaks / Caveats:** Theorem 4.1 guarantees an ordinary isogeny class of order $m$, not cyclicity of the group $E(\mathbb{F}_q)$ itself; cyclicity requires [voloch1988cyclic](voloch1988cyclic.md) Lemma 1 or Zhang's self-contained lattice reduction in Section 27 (`cm.tex`).
