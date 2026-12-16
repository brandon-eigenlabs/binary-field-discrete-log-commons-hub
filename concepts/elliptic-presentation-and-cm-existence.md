---
id: elliptic-presentation-and-cm-existence
title: "Ordinary Elliptic Presentations, Frobenius Translation Fibers, and Elementary CM Existence"
role: concept
status: verified
licence: CC-BY-4.0
cites: [waterhouse1969abelian, voloch1988cyclic, kleinjung2021quasipoly, zhang2026binarydlog]
submissions: []
relations:
  - { rel: derives-from, target: papers/waterhouse1969abelian.md }
  - { rel: derives-from, target: papers/voloch1988cyclic.md }
  - { rel: derives-from, target: papers/kleinjung2021quasipoly.md }
  - { rel: motivates, target: concepts/quartic-circle-secant-pairing-mod-l2.md }
---

# Ordinary Elliptic Presentations, Frobenius Translation Fibers, and Elementary CM Existence

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

To construct linear relations among logarithms of linear factors $\alpha + z$ in $J = \mathbb{F}_{q^d}$ without exponential descent trees, we realize $J$ via an **ordinary elliptic curve $E/\mathbb{F}_q$** whose rational point group $E(\mathbb{F}_q)$ is cyclic of prescribed order $m = 4d(\lfloor q/(4d) \rfloor + 1)$, together with a cyclic $d$-isogeny $\varphi: E \to E_1 = E/H$ ($H = \langle Q \rangle$, $\operatorname{ord}(Q) = d$) and a point $P \in E(\overline{\mathbb{F}_q})$ satisfying $\operatorname{Frob}_q(P) = P + Q$. Its $x$-coordinate $\alpha = x(P)$ generates $J = \mathbb{F}_{q^d}$ over $k = \mathbb{F}_q$, turning Frobenius shifts into translations on $E$.

## Classical vs. Self-Contained Existence

1. **Classical Existence ([waterhouse1969abelian](../papers/waterhouse1969abelian.md) + [voloch1988cyclic](../papers/voloch1988cyclic.md)):** Since $m \equiv 0 \pmod 4$ and $q$ is a power of $2$, the Frobenius trace $t = q + 1 - m$ is odd and satisfies $|t| \le 4d < 2\sqrt{q}$ (for $s = \sqrt{q} \ge 32d$). Waterhouse Theorem 4.1 guarantees an ordinary isogeny class of trace $t$ over $\mathbb{F}_q$, and Voloch Lemma 1 guarantees a curve $E$ in that class with cyclic rational group $E(\mathbb{F}_q) \cong \mathbb{Z}/m\mathbb{Z}$.
2. **Self-Contained Elementary CM Proof ([zhang2026binarydlog](../papers/zhang2026binarydlog.md) §27, `cm.tex`, Prop. 27.1):** To avoid black-box Deuring lifting in a self-contained proof, Zhang constructs complex lattices $\Lambda_i = \mathbb{Z} + \mathbb{Z}(\nu/2^i)$ for a quadratic imaginary integer $\nu$ with trace $t$ and norm $q$, proves $j$-invariant integrality over a valuation ring $\mathcal{O} \subset \mathbb{C}$ dominating $\mathbb{Z}_{(2)}$, constructs integral polynomial pairs $(F, G)$ commuting with duplication, and reduces modulo the maximal ideal to obtain an explicit ordinary curve $E/\mathbb{F}_q$ with cyclic order $m$.
3. **Deterministic Construction & Field Embedding:** Because $q = \Theta(n^2)$, exhaustive deterministic search over ordinary Weierstrass models $y^2 + xy = x^3 + a_6$ ($a_6 \in \mathbb{F}_q^\times$) and point counting find $E$ and a generator of $E(\mathbb{F}_q)$ in $\widetilde{O}(q^2) = \widetilde{O}(n^4)$ operations. Computing $\varphi: E \to E_1 = E/H$ via Vélu-type rational sums, selecting $R_* \in E_1(\mathbb{F}_q) \setminus \varphi(E(\mathbb{F}_q))$ adjusted by $2 E_1(\mathbb{F}_q)$, factoring the degree-$d$ fiber polynomial $\varphi^{-1}(R_*)$ to define $J = \mathbb{F}_{q^d}$ with $\alpha = x(P)$, and embedding the input field $F = \mathbb{F}_2[T]/(f) \hookrightarrow J$ via Berlekamp's deterministic $v^2 = v$ linear system all run in $\widetilde{O}(n^8)$ bit steps and $\widetilde{O}(n^4)$ working bits.

## What Transfers vs. What Breaks Here

- **Transfers:** Both the field-presentation idea of [kleinjung2021quasipoly](../papers/kleinjung2021quasipoly.md) and the elementary CM proof transfer cleanly to a fixed-tape deterministic machine with negligible cost ($\widetilde{O}(n^8)$ bit time, $\widetilde{O}(n^4)$ working bits) relative to the linear-algebra bottleneck.
- **Breaks / Caveats:** Under `binary-dlog-validity-v1`, citing Waterhouse + Voloch is classical textbook number theory, while including the compact elementary CM proof (`cm.tex`) eliminates any risk of a reviewer questioning omitted Deuring-lifting hypotheses. Choosing the twist/quotient carefully is required so that the odd-order subgroup and $2$-torsion structure yield exact norm valuations modulo $L^2$.

## Measured Evidence & References

- **Primary sources:** [waterhouse1969abelian](../papers/waterhouse1969abelian.md) (Thm. 4.1); [voloch1988cyclic](../papers/voloch1988cyclic.md) (Lem. 1); [kleinjung2021quasipoly](../papers/kleinjung2021quasipoly.md) (§2); [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§3 `parameters.tex`, §7 `cost.tex`, §27 `cm.tex`).
