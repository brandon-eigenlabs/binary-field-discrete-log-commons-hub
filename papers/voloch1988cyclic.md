---
id: voloch1988cyclic
title: "Voloch (1988) — A note on elliptic curves over finite fields"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [waterhouse1969abelian]
submissions: []
relations:
  - { rel: extends, target: papers/waterhouse1969abelian.md }
  - { rel: bounds, target: concepts/elliptic-presentation-and-cm-existence.md }
---

# Voloch (1988) — A note on elliptic curves over finite fields

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Author:** José Felipe Voloch
- **Venue:** *Bulletin de la Société Mathématique de France* 116(4), pp. 455–458 (1988)
- **Identifiers:** DOI `10.24033/bsmf.2107` · [Numdam PDF](https://www.numdam.org/item/10.24033/bsmf.2107.pdf)
- **Transfer Status:** `foundational`

## Key Locators & Claims

- **Lemma 1 (p. 456):** Every isogeny class of ordinary elliptic curves over $\mathbb{F}_q$ contains a curve whose rational point group $E(\mathbb{F}_q)$ is cyclic (realized by a curve whose endomorphism ring is the maximal order containing the Frobenius subring $\mathbb{Z}[\pi]$).

## What Transfers vs. What Breaks Here

- **Transfers:** Paired with [waterhouse1969abelian](waterhouse1969abelian.md) Theorem 4.1, guarantees existence of an ordinary elliptic curve $E/\mathbb{F}_q$ with $E(\mathbb{F}_q) \cong \mathbb{Z}/m\mathbb{Z}$ for $m = 4d(\lfloor q/(4d) \rfloor + 1)$, which deterministic search over $\mathbb{F}_q$ locates in $\widetilde{O}(q^2)$ steps.
- **Breaks / Caveats:** Non-constructive existence result relying on Deuring's correspondence between endomorphism orders and curves in an isogeny class; for complete self-containment under `binary-dlog-validity-v1`, Zhang Section 27 (`cm.tex`) proves the same existence directly from complex lattices and a valuation ring over $\mathbb{Z}_{(2)}$.
