/* Rabi oscillations (handbook S39) against the formula. Expectations and tolerances are fixed
 * before the model is written; every comparison is written so that NaN fails. */
#include <math.h>
#include <stdio.h>
#include <stdlib.h>

#include "../src/rabi.h"

static int failures;
#define CHECK(condition)                                                                           \
    do {                                                                                           \
        if (!(condition)) {                                                                        \
            (void)printf("FAIL line %d: %s\n", __LINE__, #condition);                              \
            failures++;                                                                            \
        }                                                                                          \
    } while (0)

static const double pi = 3.14159265358979323846;

/* Largest difference from the formula at every step up to t = 60. */
static double gap(const RabiDrive *drive, int steps)
{
    RabiSpin spin;
    CHECK(rabi_start(&spin, drive) == 0);
    double worst = 0.0;
    for (int k = 0; k < steps; k++) {
        rabi_step(&spin, drive, 60.0 / steps);
        double d = fabs(rabi_flipped(&spin) - rabi_formula(drive, spin.time));
        if (isnan(d)) {
            return NAN;
        }
        worst = fmax(worst, d);
    }
    CHECK(fabs(spin.time - 60.0) < 1e-9);
    return worst;
}

static void test_on_and_off_resonance(void)
{
    const double offs[] = {0.0, 0.25, -0.25, 0.5, -0.5, 1.5};
    for (int i = 0; i < 6; i++) {
        RabiDrive drive = {10.0, 10.0 + offs[i], 0.5, 0};
        double worst = gap(&drive, 60000);
        (void)printf("detuning %+.2f: largest difference %.2e\n", offs[i], worst);
        CHECK(worst <= 1e-4);
        /* The formula itself, written out at its first maximum. */
        double top = 0.25 / (0.25 + offs[i] * offs[i]);
        CHECK(fabs(rabi_formula(&drive, pi / sqrt(0.25 + offs[i] * offs[i])) - top) <= 1e-12);
    }
}

static void test_pi_pulse(void)
{
    const RabiDrive drive = {10.0, 10.0, 0.5, 0};
    RabiSpin spin;
    CHECK(rabi_start(&spin, &drive) == 0);
    for (int k = 0; k < 4000; k++) {
        rabi_step(&spin, &drive, pi / 0.5 / 4000.0);
    }
    CHECK(fabs(rabi_flipped(&spin) - 1.0) <= 1e-6);
    for (int k = 0; k < 4000; k++) {
        rabi_step(&spin, &drive, pi / 0.5 / 4000.0);
    }
    CHECK(fabs(rabi_flipped(&spin)) <= 1e-6);
}

static void test_second_order(void)
{
    const RabiDrive drive = {10.0, 10.25, 0.5, 0};
    double coarse = gap(&drive, 3000), fine = gap(&drive, 6000);
    (void)printf("error ratio for half the step %.3f\n", coarse / fine);
    CHECK(fabs(coarse / fine / 4.0 - 1.0) <= 0.05);
}

static void test_swinging_field(void)
{
    const RabiDrive drive = {10.0, 10.0, 0.5, 1};
    double worst = gap(&drive, 60000);
    (void)printf("field along one axis: largest difference %.4f\n", worst);
    CHECK(worst <= 2.0 * 0.5 / 10.0);
    CHECK(worst > 1e-3);
}

static void test_norm(void)
{
    const RabiDrive drive = {10.0, 9.7, 2.0, 1};
    RabiSpin spin;
    CHECK(rabi_start(&spin, &drive) == 0);
    for (int k = 0; k < 100000; k++) {
        rabi_step(&spin, &drive, 0.01);
    }
    CHECK(fabs(rabi_norm(&spin) - 1.0) <= 1e-11);
}

static void test_invalid_drives(void)
{
    RabiSpin spin;
    const RabiDrive good = {1.0, 1.0, 0.0, 0}, negative = {1.0, 1.0, -0.1, 0},
                    none = {NAN, 1.0, 0.1, 0};
    /* A refusal counts only when a good drive is accepted. */
    int accepted = rabi_start(&spin, &good) == 0;
    CHECK(accepted && rabi_formula(&good, 3.0) == 0.0);
    CHECK(accepted && rabi_start(&spin, &negative) == -1);
    CHECK(accepted && rabi_start(&spin, &none) == -1);
}

int main(void)
{
    test_on_and_off_resonance();
    test_pi_pulse();
    test_second_order();
    test_swinging_field();
    test_norm();
    test_invalid_drives();
    (void)printf("rabi: %d failure(s)\n", failures);
    return failures ? EXIT_FAILURE : EXIT_SUCCESS;
}
