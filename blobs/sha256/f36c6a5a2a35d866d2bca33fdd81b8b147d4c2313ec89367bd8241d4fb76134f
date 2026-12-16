---
id: legall2012rectangular
title: "Le Gall (2012) — Faster algorithms for rectangular matrix multiplication"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [vassilevskawilliams2012multiplying]
submissions: []
relations:
  - { rel: extends, target: papers/vassilevskawilliams2012multiplying.md }
  - { rel: motivates, target: leads/rectangular-convexity-1445-over-138.md }
---

# Le Gall (2012) — Faster algorithms for rectangular matrix multiplication

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Author:** François Le Gall
- **Venue:** *Proceedings of the 53rd Annual IEEE Symposium on Foundations of Computer Science (FOCS 2012)*, pp. 514–523
- **Identifiers:** DOI `10.1109/FOCS.2012.80` · arXiv `1204.1111`
- **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1 & Table 1 (arXiv:1204.1111):** Improves the dual rectangular matrix multiplication exponent to **$\alpha > 0.30298$** (improving Coppersmith's $0.29462$) and tabulates direct upper bounds on $\omega(1, 1, k)$ across $k \in (0, 1]$, including $\omega(1, 1, 0.80) < 2.224790$ and $\omega(1, 1, 0.85) < 2.260830$.
- **Primary-Source Attribution Note:** The follow-up paper by Le Gall and Florent Urrutia (*Improved rectangular matrix multiplication using powers of the Coppersmith–Winograd tensor*, SODA 2018, arXiv:`1708.05622`) subsequently raised the dual exponent to **$\alpha > 0.31389$** (in particular $\alpha \ge 31/100$).

## What Transfers vs. What Breaks Here

- **Transfers:** In Regime 2 of our $\tau = 1/3$ Wronskian schedule (worst case $\lambda = n$, $d = 2/3$), the displacement expansion multiplies $(n^4 \times n^{10/3}) \times (n^{10/3} \times n^4)$ — aspect ratio $\beta = 5/6 \approx 0.8333$. Using rectangular convexity $\omega(1, \beta, 1) \le 2 + (\omega - 2)(\beta - \alpha)/(1 - \alpha)$ with $\omega < 19/8$:
  - Le Gall (FOCS 2012) $\alpha \ge 3/10$ gives $\omega(1, 5/6, 1) \le 16/7$ and runtime exponent **$220/21 \approx 10.4762$** at $S = 25/3$.
  - Le Gall & Urrutia (SODA 2018) $\alpha \ge 31/100$ ($\alpha > 0.31389$) gives $\omega(1, 5/6, 1) \le 1261/552$ and exact rational runtime exponent **`1445/138 ≈ 10.4710`** at $S = 25/3$ ([rectangular-convexity-1445-over-138.md](../leads/rectangular-convexity-1445-over-138.md)).
  - Direct linear interpolation of Le Gall (FOCS 2012) Table 1 between $k = 0.80$ and $k = 0.85$ gives $\omega(1, 5/6, 1) < 2.24882$, pushing runtime down to $\approx 10.3286$ at $S = 25/3$.
- **Breaks / Caveats:** Requires proving fixed-tape uniformity of rectangular bilinear formula enumeration with denominators coprime to $L$ and auxiliary primes $> 12c$, adding proof complexity compared to square blocking at `(127/12, 25/3)`.
