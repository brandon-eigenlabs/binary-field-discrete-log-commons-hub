---
id: granger2018discrete
title: "Granger, Kleinjung & Zumbragel (2018) — DLP in finite fields of fixed characteristic"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [barbulescu2014heuristic]
submissions: []
relations:
  - { rel: extends, target: papers/barbulescu2014heuristic.md }
  - { rel: motivates, target: papers/kleinjung2021quasipoly.md }
---

# Granger, Kleinjung & Zumbragel (2018) — DLP in finite fields of fixed characteristic

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Robert Granger, Thorsten Kleinjung, Jens Zumbragel
- **Venue:** *Transactions of the American Mathematical Society 370(5), 3129-3145* (2018)
- **Identifiers:** DOI `10.1090/tran/7027`
- **Domain:** `discrete-log` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 2-4 (pp. 3131-3143):** Develops an independent quasi-polynomial algorithm and the ZigZag / degree-2 elimination strategy for fixed-characteristic finite fields, rigorously eliminating several heuristic steps in the factor-base relation phase.

## What Transfers vs. What Breaks Here

- **Transfers:** Shows how twisted/Kummer field representations simplify relation generation and reduce base-field overhead in fixed characteristic.
- **Breaks / Caveats:** Quasi-polynomial descent branching precludes direct polynomial-time transfer unless coupled with a polynomial-size full-rank linear system.
