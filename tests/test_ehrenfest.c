/* Ehrenfest's theorem and the uncertainty relation (handbook S40, S41). Expectations and tolerances
 * are fixed before the averages are written; every comparison is written so that NaN fails. */
#include <math.h>
#include <stdio.h>
#include <stdlib.h>

#include "../src/ehrenfest.h"

static int failures;
#define CHECK(condition)                                                                           \
    do {                                                                                           \
        if (!(condition)) {                                                                        \
            (void)printf("FAIL line %d: %s\n", __LINE__, #condition);                              \
            failures++;                                                                            \
        }                                                                                          \
    } while (0)

/* A packet of the width of the ground state let go at x = 3, on 1001 points from -10 to 10. */
static void release(Wave *w, double quartic)
{
    CHECK(wave_init(w, (Grid){1001, -10.0, 0.02, 0.005}) == 0);
    ehrenfest_well(w, quartic);
    wave_gaussian(w, (Packet){3.0, sqrt(0.5), 0.0});
}

/* A classical particle in the same well, by velocity Verlet. */
typedef struct {
    double quartic, until;
} Fall;

static double classical(Fall fall)
{
    double quartic = fall.quartic, x = 3.0, v = 0.0, dt = fall.until / 20000.0;
    for (int k = 0; k < 20000; k++) {
        v -= 0.5 * dt * (x + quartic * x * x * x);
        x += dt * v;
        v -= 0.5 * dt * (x + quartic * x * x * x);
    }
    return x;
}

/* One step, comparing the changes of <x> and <p> with the averages at its middle. */
static double step_gap(Wave *w, double complex *before)
{
    double x = wave_mean_x(w), p = ehrenfest_momentum(w);
    for (int j = 0; j < w->n; j++) {
        before[j] = w->psi[j];
    }
    wave_step(w);
    double dx = (wave_mean_x(w) - x) / w->dt, dp = (ehrenfest_momentum(w) - p) / w->dt;
    double complex *after = w->psi;
    for (int j = 0; j < w->n; j++) {
        before[j] = 0.5 * (before[j] + after[j]);
    }
    w->psi = before;
    double gap = fmax(fabs(dx - ehrenfest_momentum(w)), fabs(dp - ehrenfest_force(w)));
    if (isnan(ehrenfest_momentum(w)) || isnan(ehrenfest_force(w))) {
        gap = NAN;
    }
    w->psi = after;
    return gap;
}

static void test_theorem_step_by_step(void)
{
    static double complex middle[1001];
    const double wells[] = {0.0, 0.02, 0.1};
    for (int i = 0; i < 3; i++) {
        Wave w;
        release(&w, wells[i]);
        double worst = 0.0;
        int good = 0;
        for (int k = 0; k < 1000; k++) {
            double gap = step_gap(&w, middle);
            good += gap <= 1e-6;
            worst = gap <= worst ? worst : gap;
        }
        (void)printf("quartic %.2f: theorem within %.1e in %d of 1000 steps\n", wells[i], worst,
                     good);
        CHECK(good == 1000);
        wave_free(&w);
    }
}

static void test_harmonic_packet_is_newtonian(void)
{
    Wave w;
    release(&w, 0.0);
    double worst = 0.0;
    int good = 0;
    for (int k = 1; k <= 1257; k++) {
        wave_step(&w);
        double gap = fabs(wave_mean_x(&w) - 3.0 * cos(k * w.dt));
        worst = fmax(worst, gap);
        good += gap <= 1e-2;
    }
    (void)printf("harmonic: largest distance from Newton %.2e\n", worst);
    CHECK(good == 1257);
    wave_free(&w);
}

static void test_quartic_packet_leaves_newton(void)
{
    Wave w;
    release(&w, 0.1);
    CHECK(fabs(w.v[0] - (50.0 + 250.0)) < 1e-9); /* the well itself, at x = -10 */
    double worst = 0.0;
    for (int k = 1; k <= 2400; k++) {
        wave_step(&w);
        if (k % 100 == 0) {
            worst = fmax(worst, fabs(wave_mean_x(&w) - classical((Fall){0.1, k * w.dt})));
        }
    }
    (void)printf("quartic: largest distance from Newton %.3f\n", worst);
    CHECK(worst > 0.3);
    wave_free(&w);
}

/* Grid force minus the average of -V' for a moving packet in the quartic well. */
static double force_error(double dx)
{
    Wave w;
    CHECK(wave_init(&w, (Grid){(int)lround(20.0 / dx) + 1, -10.0, dx, 0.005}) == 0);
    ehrenfest_well(&w, 0.1);
    wave_gaussian(&w, (Packet){1.5, sqrt(0.5), 1.0});
    double want = 0.0;
    for (int j = 0; j < w.n; j++) {
        double x = wave_x(&w, j);
        want -= (x + 0.1 * x * x * x) * creal(w.psi[j] * conj(w.psi[j])) * dx;
    }
    double error = ehrenfest_force(&w) - want;
    wave_free(&w);
    return error;
}

static void test_continuum_limit(void)
{
    double ratio = force_error(0.04) / force_error(0.02);
    (void)printf("force error ratio for half the spacing %.3f\n", ratio);
    CHECK(fabs(ratio / 4.0 - 1.0) <= 0.05);
}

static void test_uncertainty(void)
{
    const double widths[] = {0.5, 1.0, 2.0};
    for (int i = 0; i < 3; i++) {
        Wave w;
        double sigma = widths[i];
        CHECK(wave_init(&w, (Grid){3001, -30.0, 0.02, 0.01}) == 0);
        wave_gaussian(&w, (Packet){0.0, sigma, 0.0});
        for (int k = 0; k <= 400; k++) {
            if (k == 0 || k == 100 || k == 200 || k == 400) {
                double grow = hypot(1.0, 0.01 * k / (2.0 * sigma * sigma));
                EhrenfestSpread s = ehrenfest_spread(&w);
                CHECK(fabs(s.x / (sigma * grow) - 1.0) <= 0.005);
                CHECK(fabs(s.x * s.p / (0.5 * grow) - 1.0) <= 0.005);
                CHECK(s.x * s.p >= 0.4975);
            }
            wave_step(&w);
        }
        wave_free(&w);
    }
}

static void test_squeezed_spreads_faster(void)
{
    double widths[2];
    for (int i = 0; i < 2; i++) {
        Wave w;
        CHECK(wave_init(&w, (Grid){3001, -30.0, 0.02, 0.01}) == 0);
        wave_gaussian(&w, (Packet){0.0, i == 0 ? 0.5 : 1.0, 0.0});
        for (int k = 0; k < 600; k++) {
            wave_step(&w);
        }
        widths[i] = ehrenfest_spread(&w).x;
        wave_free(&w);
    }
    (void)printf("width at t = 6: %.3f from 0.5, %.3f from 1\n", widths[0], widths[1]);
    CHECK(widths[0] > widths[1]);
}

int main(void)
{
    test_theorem_step_by_step();
    test_harmonic_packet_is_newtonian();
    test_quartic_packet_leaves_newton();
    test_continuum_limit();
    test_uncertainty();
    test_squeezed_spreads_faster();
    (void)printf("ehrenfest: %d failure(s)\n", failures);
    return failures ? EXIT_FAILURE : EXIT_SUCCESS;
}
