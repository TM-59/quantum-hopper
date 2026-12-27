# 12. Averages: Ehrenfest's theorem and the uncertainty relation

What the averages of a packet do. The packet is moved by the unchanged `wave_step` of page 2; `src/ehrenfest.c` only reads
averages from it and prepares two wells.

[Back to the index](README.md)

## S40 — Ehrenfest: the averages obey d⟨x⟩/dt = ⟨p⟩/m and d⟨p⟩/dt = ⟨−V′⟩

**Statement.** For any packet in any potential

$$\frac{d\langle x\rangle}{dt}=\frac{\langle p\rangle}m,\qquad\frac{d\langle p\rangle}{dt}=\langle-V'(x)\rangle .$$

This is Newton's law with one difference: the force is averaged over the packet, $\langle V'(x)\rangle$, and not taken at its
middle, $V'(\langle x\rangle)$. The two agree for a force that is constant or grows evenly with $x$. In every other well the middle of the packet
follows the classical orbit only as long as the packet is narrow against the distance over which the force bends. [Ehrenfest 1927; Griffiths 2005, problem 1.7; Cohen-Tannoudji, Diu & Laloë 1977, ch. III D.]

**Assumptions and where they break.** The packet stays away from the walls of the box, which push without appearing in $V$. The theorem
says nothing about a measured particle, only about averages. On the grid it holds in its own form: $p$ is the central difference
$-i(\psi_{j+1}-\psi_{j-1})/2\Delta x$ and the force acts between neighbouring points; both differ from the
continuum by terms of the order $\Delta x^2$.

**Derivation.** $i\hbar\,d\langle A\rangle/dt=\langle[A,H]\rangle$ with $[x,p^2/2m]=i\hbar p/m$ and $[p,V]=-i\hbar V'$. The same algebra on the grid gives
$\langle x\rangle$ and $\langle p\rangle$ of the difference operators. A Crank–Nicolson step $\psi_{n+1}-\psi_n=-i\Delta t H\bar\psi$ with $\bar\psi=(\psi_n+\psi_{n+1})/2$ changes
every average by exactly $-i\Delta t\langle\bar\psi|[A,H]|\bar\psi\rangle$, so the theorem holds for the numbers of the program to rounding, not only for small steps.

![In a well with the force in proportion to x the average place of the packet lies on Newton's orbit](figures/ehrenfest-harmonic.svg)

![With a quartic term the packet spreads over the well, its average swings less and less while Newton's particle goes on](figures/ehrenfest-quartic.svg)

**Code.** `ehrenfest_well` (the well $x^2/2+\lambda x^4/4$), `ehrenfest_momentum` and `ehrenfest_force` (the two averages on the grid) in
`src/ehrenfest.c`; `wave_mean_x` of S02. `./quantum-hopper --newton` lets a packet and a classical particle swing side by side.

**Tests.** `tests/test_ehrenfest.c`. `test_theorem_step_by_step`: for $\lambda$ = 0, 0.02 and 0.1 the changes of $\langle x\rangle$ and $\langle p\rangle$ in each of 1000 steps are those of the
averages at the middle of the step within ${}10^{-6}$ per unit of time. `test_harmonic_packet_is_newtonian`: for $\lambda=0$ the packet stays within ${}10^{-2}$ of
$3\cos t$ for one swing. `test_quartic_packet_leaves_newton`: for $\lambda=0.1$ it is more than 0.3 away from the classical
particle within 12 units of time, while the theorem still holds. `test_continuum_limit`: the grid's force differs from the average of $-V'$ four times less on half the spacing, within 5 %. Measured: `ehrenfest-impulse`.

## S41 — Uncertainty: Δx Δp ≥ ħ/2, and a squeezed packet spreads faster

**Statement.** No state has $\Delta x\,\Delta p$ below $\hbar/2$. The Gaussian packet of S02 starts exactly there with $\Delta p=1/2\sigma$, keeps its $\Delta p$ when it is free, and
spreads as

$$\Delta x(t)=\sigma\sqrt{1+\left(\frac t{2\sigma^2}\right)^2}\;\longrightarrow\;\frac t{2\sigma},\qquad\Delta x\,\Delta p=\tfrac12\sqrt{1+\left(\frac t{2\sigma^2}\right)^2}.$$

Half the width at the start doubles the speed of spreading at the end. The width itself is the statement of S02; new here are the product
and the comparison of a narrow packet with a wide one. [Heisenberg 1927; Kennard 1927; Griffiths 2005, section 3.5.]

**Assumptions and where they break.** A free particle; a force that grows with $x$ can turn the spreading round (S35). $\hbar=m=1$. On the grid $\langle p^2\rangle$ is taken from the kinetic
energy, whose waves near the spacing are slower than in the continuum (S03), so a packet must be several points wide.

**Derivation.** The Cauchy–Schwarz inequality for $(x-\langle x\rangle)\psi$ and $(p-\langle p\rangle)\psi$ with $[x,p]=i\hbar$ gives the bound; it is reached
when the two are proportional, that is, for a Gaussian. Free motion changes the phase of every momentum and not its share, so $\Delta p$ stands
still, while each momentum moves with its own speed and pulls the packet apart with $\Delta p\,t$.

![Width against time: the packet that started at 0.5 overtakes the one that started at 1 at t = 1 and the one at 2 at t = 2](figures/uncertainty-spread.svg)

**Code.** `ehrenfest_spread` ($\Delta x$ and $\Delta p$) in `src/ehrenfest.c`. `./quantum-hopper --squeeze` lets a narrow and a wide packet spread.

**Tests.** `test_uncertainty`: for $\sigma$ = 0.5, 1 and 2 at $t$ = 0, 1, 2 and 4 the width is within 0.5 % of the formula, the product within 0.5 % of its formula
and nowhere below 0.4975. `test_squeezed_spreads_faster`: at $t=6$ the packet with $\sigma=0.5$ has become wider than the one with $\sigma=1$, though it started half as wide. Measured: `uncertainty-0.5-t4`, `uncertainty-1.0-t4` and `uncertainty-2.0-t4`.
