---
id: quartic-circle-secant-pairing-mod-l2
title: "Elliptic Quartic Plane Sections and Modulo L^2 Secant Error Pairing"
role: concept
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog, kleinjung2021quasipoly]
submissions: []
relations:
  - { rel: derives-from, target: concepts/elliptic-presentation-and-cm-existence.md }
  - { rel: derives-from, target: concepts/two-round-trace-interpolation.md }
  - { rel: motivates, target: concepts/odd-determinant-transfer-and-split-rule.md }
---

# Elliptic Quartic Plane Sections and Modulo $L^2$ Secant Error Pairing

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

Why does an **arbitrary** solution to Zhang's homogeneous linear system of quartic plane-section relations over the composite ring $\mathbb{Z}/L\mathbb{Z}$ reveal the true discrete logarithms of $\{(\alpha + z)/(\alpha + z_0) : z \in \Omega_C\}$ up to a **single** common scalar modulo $L$ — without assuming any heuristic full-rank conjecture? Proposition 5.1 (`secants.tex`) proves this unconditionally by pairing lifts at precision $L^2$ on a single nonsplit quadric $\mathcal{Q} \subset \mathbb{P}^3(\mathbb{F}_q)$, making every $2 \times 2$ minor $d_a d^*_{a'} - d_{a'} d^*_a$ vanish modulo $L$.

## Geometric & Algebraic Mechanism

1. **Segre Elliptic Quartic & Circle System (`circles.tex` §4):** Embed the curve $X$ via a $(2,2)$ map $\jmath: X \hookrightarrow \mathbb{P}^1 \times \mathbb{P}^1 \subset \mathbb{P}^3$ onto the nonsplit quadric $\mathcal{Q}$ (defined over $k = \mathbb{F}_q$, parametrized by $\mathbb{P}^1(k_2)$ where $k_2 = \mathbb{F}_{q^2}$). Every plane section of $\mathcal{Q}$ cuts out a norm circle or trace line in $k_2$ and induces a principal divisor on $X$ of degree $4$, yielding a sparse homogeneous linear relation over $\mathbb{Z}/L\mathbb{Z}$ among fiber variables $d_a$ and quadric point variables $p_b$. The weight construction (`lem:weight`) proves existence of a true logarithm solution $(d^*, p^*)$ with $2 u^{-1}(d^*_{\varphi U_z} - d^*_{\varphi U_{z_0}}) \equiv \Lambda((\alpha + z)/(\alpha + z_0)) \pmod L$.
2. **Exact $\bmod L^2$ Lift (`parameters.tex` Lemma 3.1):** Since every prime $\ell \mid L$ exceeds $2q$ (and $L \mid 2^n - 1$ with $d = 2n$), there exists a lift $\widehat{u} \in (\mathbb{Z}/L^2\mathbb{Z})^\times$ with $\widehat{u}^d \equiv 1 \pmod{L^2}$, $q - \widehat{u}^2 = L \cdot (\text{unit}) \pmod{L^2}$, and $q - \widehat{u}^{-2}$ a unit.
3. **Secant Pairing & Exact Gram Symmetry (`secants.tex` §5):** For two plane-section grids $M_r, M_{r'}$, tangent-plane orthogonality (`lem:tangency`) gives $M_r^{\mathsf{T}} W \Psi = 0$, while the diagonal weight matrix $W$ yields $\Psi^{\mathsf{T}} W \Psi = L \cdot (\text{unit}) \pmod{L^2}$. Crucially, an exact integer matrix symmetry

$$M_r \Delta^{-1} M_{r'}^{\mathsf{T}} = M_{r'} \Delta^{-1} M_r^{\mathsf{T}}$$

holds across all interior and boundary point pairs (proved via characteristic polynomials and the special-pair coincidence lemma `lem:coincidence`). Pairing an arbitrary $\bmod D$ solution lifted to $\bmod DL$ against $(d^*, p^*)$ cancels the product of two $O(L)$ errors modulo $L^2$, dividing by the exact factor $L$ to force all $2 \times 2$ minors $d_a d^*_{a'} - d_{a'} d^*_a \equiv 0 \pmod D$.
4. **Rank-1 Free Line Projection:** Because Theorem 2.1 guarantees that $d^*$ generates the unit ideal modulo $D$, taking a Bézout linear combination of the minor identities shows that the projected solution module on the fiber coordinates is a **free rank-1 module** over $\mathbb{Z}/D\mathbb{Z}$ — even though the full system may have extra kernel directions on auxiliary point variables.

## What Transfers vs. What Breaks Here

- **Transfers:** The comparison holds locally at **every** divisor $1 < D \mid L$ and even for rational columns satisfying only a subset of three grids (`randomized.tex` Lemma 9.1, `space.tex` §10.1), enabling both streaming single-row replacement and modulus-splitting solvers.
- **Breaks / Caveats:** As demonstrated by Zhang's singular-grid example (`stationary.tex` §22), choosing an arbitrary preimage on a single grid can fail when the true entries vanish modulo a prime $\ell \mid D$; the full circle system (or verified multi-grid check `eq:all-pairs`) is required to eliminate spurious auxiliary-variable directions.

## Measured Evidence & References

- **Primary sources:** [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§3 Lem. 3.1, §4 `circles.tex`, §5 Prop. 5.1 `secants.tex`, §22 `stationary.tex`).
