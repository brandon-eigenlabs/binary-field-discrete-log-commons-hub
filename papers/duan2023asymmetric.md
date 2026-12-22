---
id: duan2023asymmetric
title: "Duan, Wu & Zhou (2023) — Faster Matrix Multiplication via Asymmetric Hashing (FOCS 2023)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [coppersmith1990matrix, vassilevskawilliams2012multiplying]
submissions: []
relations:
  - { rel: extends, target: papers/vassilevskawilliams2012multiplying.md }
  - { rel: motivates, target: papers/alman2025asymmetry.md }
---

# Duan, Wu & Zhou (2023) — Faster Matrix Multiplication via Asymmetric Hashing (FOCS 2023)

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Ran Duan, Hongxun Wu, Renfei Zhou
- **Venue:** *Proceedings of the 64th IEEE Symposium on Foundations of Computer Science (FOCS 2023), 2129-2138* (2023)
- **Identifiers:** DOI `10.1109/FOCS57990.2023.00130` · arXiv `2210.10173`
- **Domain:** `linear-algebra` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1.1 & Sections 3-5 (pp. 2129-2137, arXiv:2210.10173):** Introduces asymmetric hashing in the laser method to compensate for combination-loss asymmetry on the Coppersmith-Winograd tensor, breaking the 2.37286 plateau to achieve omega < 2.371866.

## What Transfers vs. What Breaks Here

- **Transfers:** Peer-reviewed classical FMM bound drop-in compatible with our Deterministic (31/3, 25/3) and Streamed-B Gap A schedules.
- **Breaks / Caveats:** Cannot cross Strassen's generic-block barrier for Las Vegas Gap B.
