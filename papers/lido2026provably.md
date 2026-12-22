---
id: lido2026provably
title: "Lido (2026) — Provably quasi-polynomial DLP in small characteristic via elliptic curves"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [barbulescu2014heuristic, cheng2014traps, kleinjung2021quasipoly, waterhouse1969abelian]
submissions: []
relations:
  - { rel: extends, target: papers/kleinjung2021quasipoly.md }
  - { rel: extends, target: papers/barbulescu2014heuristic.md }
  - { rel: motivates, target: overview/03-literature-map-and-transfer-matrix.md }
---

# Lido (2026) — Provably quasi-polynomial DLP in small characteristic via elliptic curves

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Guido Lido
- **Venue:** *Finite Fields and Their Applications 111, 102753 (52 pp.)* (2026)
- **Identifiers:** DOI `10.1016/j.ffa.2025.102753` · arXiv `2206.10327`
- **Domain:** `discrete-log` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorem 1.1 & Sections 2-6 (arXiv:2206.10327 / FFA 2026):** Provides an independent peer-reviewed proof of unconditional quasi-polynomial DLP in finite fields of small characteristic by pairing the BGJT descent structure with elliptic-curve field presentations whose abundance eliminates BGJT traps.

## What Transfers vs. What Breaks Here

- **Transfers:** Gives a clean, modular elliptic-presentation analysis and trap-avoidance mechanism complementary to Kleinjung-Wesolowski (2022) and Zhang (2026).
- **Breaks / Caveats:** Recursive BGJT descent cannot achieve polynomial time without replacing descent by a complete polynomial-size linear system.
