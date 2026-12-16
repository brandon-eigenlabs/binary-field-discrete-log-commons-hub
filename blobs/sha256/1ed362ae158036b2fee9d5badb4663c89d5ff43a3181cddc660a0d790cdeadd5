---
id: two-extraction-folded-wronskian-projector
title: "Two-Extraction Folded Wronskian Projector and Auxiliary-Modulus Hankel Evaluation"
role: concept
status: verified
licence: CC-BY-4.0
cites: [forbes2013wronskian, zhang2026binarydlog, vassilevskawilliams2012multiplying, legall2012rectangular]
submissions: [6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: derives-from, target: papers/forbes2013wronskian.md }
  - { rel: derives-from, target: concepts/block-toeplitz-approximant-generalized-inverse.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: motivates, target: leads/rectangular-convexity-1445-over-138.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
---

# Two-Extraction Folded Wronskian Projector and Auxiliary-Modulus Hankel Evaluation

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

When the Krylov defect $h$ of the compact projector $P_0 = I_c - K G Y$ is far larger than the true kernel dimension $v_D = \dim(\ker B_0)$ ($\lambda v_D = \widetilde{O}(c)$, whereas $\lambda h = \widetilde{O}(c t_0)$), materializing an $h$-column basis of $\operatorname{im}(P_0)$ would overflow working memory. Zhang's two-extraction projector (`condense.tex` §20, `projector.tex` §21) runs **two deterministic folded Wronskian rank-condenser extractions** storing only chosen index sets $(E_1, F_1)$ and a short $h \times h$ inverse $U_1^{-1}$, expanding full $c$-row columns **only** for the final kernel basis $R F_2$ of width $v_D$.

## Algebraic Mechanism

1. **Folded Wronskian Windows (`condense.tex` Lem. 20.2, [forbes2013wronskian](../papers/forbes2013wronskian.md)):** Because every prime $\ell \mid D$ exceeds $12c$, a deterministic search finds $\omega \in (\mathbb{Z}/D\mathbb{Z})^\times$ whose multiplicative order modulo every $\ell \mid D$ is at least $12c$ (without factoring $D$, splitting $D$ on any non-unit gcd). Consecutive folded Wronskian windows $V_\ell$ ($J_{\text{win}} = \lceil 4c/h \rceil$ windows of height $O(h)$) guarantee that any nonzero matrix $T$ of rank $\le h$ (modulo every prime $\ell \mid D$) has a nonzero entry in at least one two-sided measurement $V_\ell T V_\ell^{\mathsf{T}}$ (and similarly over prime powers via nilpotent-safe termination using $T(K G W_0) = 0$).
2. **Two-Extraction Identity (`projector.tex` §21.1):** Let $S = B_0 P_0$. Both $P_0$ and $S$ annihilate $Z_0 = K G W_0$ on the right.
   - **Extraction 1 (on $S$):** Iteratively pick unit-pivot submatrices from $V_\ell S_{\text{rem}} V_\ell^{\mathsf{T}}$, maintaining $S_{\text{rem}} = S - S F_1 (E_1 S F_1)^{-1} E_1 S$ until $S_{\text{rem}} = 0$. Set $U_1 = E_1 S F_1$ (order $\le h$) and define the implicit projector

$$R = P_0 - P_0 F_1 U_1^{-1} E_1 S.$$

Then $B_0 R = S - S F_1 U_1^{-1} E_1 S = 0$, while $R$ fixes $\ker B_0$ (since $P_0$ fixes $\ker B_0$ and $S = B_0 P_0$ vanishes on $\ker B_0$). Hence $R$ is a projector onto **exactly** $\ker B_0$, and $R Z_0 = 0$ still holds.
   - **Extraction 2 (on $R$):** Run the same folded Wronskian extraction on $R$, evaluating every needed rectangle $A R B = A P_0 B - (A P_0 F_1) U_1^{-1} (E_1 S B)$ using only entries of the transforms of $P_0$ and $S$. At termination with lists $(E_2, F_2)$, expand **only** the $v_D$ columns $R F_2$, which form a free basis of $\ker B_0$ with $c v_D \lambda_D = \widetilde{O}(c^2) = \widetilde{O}(n^8)$ bits!
3. **Auxiliary-Modulus Hankel Evaluation (`condense.tex` §20.3, `projector.tex` §21.2):** To avoid storing $c \times c$ matrices of full $\lambda$-bit precision when $\lambda > n^\tau$, partition the $J_{\text{win}}$ windows into $G_*$ groups and lift the displacement expansion and two-sided Wronskian evaluation (using the Bluestein/Hankel identity $ij = \binom{i+j}{2} - \binom{i}{2} - \binom{j}{2}$) over small coprime auxiliary prime-power moduli of bit length $\ell_{\text{aux}} = \Theta(n^\tau \log n)$ (total bit length $O(\lambda + t_0 \log n) = \widetilde{O}(\lambda)$). Read off only the $O(c h / G_* + h^2)$ entries needed for the current group, reconstruct by centered CRT modulo $D$, and apply the short inverse $U_1^{-1}$ *after* reduction modulo $D$.

## What Transfers vs. What Breaks Here

- **Transfers:** Decoupling the two-extraction projector from Zhang's two-step schedule ($\tau = 0.486$) and instead setting the continuous power-of-two schedule $t_0(\lambda) = \Theta(\lambda^{1/2} n^{1/6})$ at the exact fixed point $\tau = 1/3$ lowers working space from $\widetilde{O}(n^{8.486})$ to $\widetilde{O}(n^{25/3})$ while attaining $O(n^{127/12} \operatorname{polylog}(n))$ time with classical $\omega_{\mathbb{Q}} < 19/8$ ([continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md)).
- **Breaks / Caveats:** Storing $U_1^{-1}$ ($O(h^2 \lambda)$ bits) and the explicit output basis $R F_2$ ($O(c v_D \lambda) = \widetilde{O}(n^8)$ bits) creates a hard $S \ge 8$ floor for every explicit-projector variant (see [sub-n8-space-krylov-condenser.md](../leads/sub-n8-space-krylov-condenser.md)).

## Measured Evidence & References

- **Primary sources:** [forbes2013wronskian](../papers/forbes2013wronskian.md); [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§20 `condense.tex` Thm. 20.1 & Lem. 20.2, §21 `projector.tex` Cor. 21.1).
- **Yukon submissions:** Underlies the space bound of [`6604a380`](../submissions/6604a380.md) (`K`, `8.486`).
