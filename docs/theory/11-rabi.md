# 11. A driven spin: Rabi oscillations

A spin in a steady field, turned by a second field that rotates. This page is a separate model, `src/rabi.c`; the
wave solvers and the game do not use it.

[Back to the index](README.md)

## S39 — Rabi oscillations: P = Ω²/(Ω² + δ²) sin²(√(Ω² + δ²) t/2)

**Statement.** A spin ½ has two levels $\hbar\omega_0$ apart. A weak field turning with the frequency $\omega$ couples them,

$$H(t)=\frac\hbar2\begin{pmatrix}\omega_0&\Omega e^{-i\omega t}\\\Omega e^{i\omega t}&-\omega_0\end{pmatrix}.$$

Started in the upper state, it is found in the lower one with the probability

$$P(t)=\frac{\Omega^2}{\Omega^2+\delta^2}\,\sin^2\!\left(\tfrac12\sqrt{\Omega^2+\delta^2}\;t\right),\qquad\delta=\omega-\omega_0.$$

On resonance ($\delta=0$) the spin turns over completely, however weak the drive; a pulse of the duration $\pi/\Omega$ flips it. Off
resonance it swings faster but never gets all the way: the largest probability is ½ at $\delta=\Omega$. [Sakurai & Napolitano, _Modern Quantum Mechanics_, 2nd ed. 2011, section 5.5; Rabi 1937.]

**Assumptions and where they break.** Two levels only, no loss of phase to the surroundings, so the swing never dies; in the laboratory it
does after the coherence time. The formula is exact for a field that turns. A field that only swings, $2\Omega\cos\omega t$ along
one axis, is two fields turning opposite ways; the second one is far off resonance, adds a ripple of the order $\Omega/\omega$ and shifts the
resonance (Bloch and Siegert 1940).

**Derivation.** In the frame that turns with the field, $\psi=e^{-i\omega t\sigma_z/2}\chi$, the Hamiltonian stands still,
$H'=\tfrac\hbar2(-\delta\,\sigma_z+\Omega\,\sigma_x)$. It turns the spin about a fixed axis with the rate $\sqrt{\Omega^2+\delta^2}$, and the lower component
gives the formula. The code does not change the frame: it follows $H(t)$ in the laboratory with the exact
exponential of $H$ at the middle of each step, which keeps the norm to rounding and is of second order in the step.

![Probability of the lower state against time: on resonance it reaches 1, detuned by the strength ½, detuned by 1.5 a tenth](figures/rabi-swing.svg)

![Largest probability against the detuning: the turning field lies on the formula, a field along one axis slightly above it on the low side](figures/rabi-resonance.svg)

**Code.** `rabi_start`, `rabi_step` and `rabi_flipped` (the spin in the laboratory frame), `rabi_formula` (the probability above) and
`rabi_norm` in `src/rabi.c`. `./quantum-hopper --rabi` drives a spin.

**Tests.** `tests/test_rabi.c`, $\omega_0=10$, $\Omega=0.5$, steps of 0.001. `test_on_and_off_resonance`: for $\delta$ = 0, ±0.25, ±0.5 and 1.5 the
probability is within ${}10^{-4}$ of the formula at every step up to $t=60$. `test_pi_pulse`: after $\pi/\Omega$ on resonance the spin is flipped within
${}10^{-6}$, after twice that back within ${}10^{-6}$. `test_second_order`: half the step gives a quarter of the error within 5 %.
`test_swinging_field`: a field along one axis stays within $2\Omega/\omega$ of the formula and differs from it by more than ${}10^{-3}$. `test_norm`: the total
probability is 1 within ${}10^{-11}$. `test_invalid_drives` checks the refusals. Measured: `rabi-gap-0.0`, `rabi-gap-0.5` and `rabi-gap-1.5`.
