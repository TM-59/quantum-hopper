#include "rabi.h"

#include <math.h>

int rabi_start(RabiSpin *spin, const RabiDrive *drive)
{
    if (!isfinite(drive->splitting) || !isfinite(drive->drive) || !(drive->strength >= 0.0) ||
        !isfinite(drive->strength)) {
        return -1;
    }
    *spin = (RabiSpin){{1.0, 0.0}, {0.0, 0.0}, 0.0};
    return 0;
}

void rabi_step(RabiSpin *spin, const RabiDrive *drive, double dt)
{
    /* H = x sigma_x + y sigma_y + z sigma_z at the middle of the step;
     * exp(-i H dt) = cos(w dt) - i sin(w dt) H / w. */
    double angle = drive->drive * (spin->time + 0.5 * dt);
    double x = 0.5 * drive->strength * cos(angle), y = 0.5 * drive->strength * sin(angle);
    double z = 0.5 * drive->splitting;
    if (drive->swinging) {
        x *= 2.0;
        y = 0.0;
    }
    double w = sqrt(x * x + y * y + z * z);
    double c = cos(w * dt), k = w > 0.0 ? sin(w * dt) / w : dt;
    double r0 = spin->re[0], i0 = spin->im[0], r1 = spin->re[1], i1 = spin->im[1];
    /* h = H psi */
    double hr0 = z * r0 + x * r1 + y * i1, hi0 = z * i0 + x * i1 - y * r1;
    double hr1 = x * r0 - y * i0 - z * r1, hi1 = x * i0 + y * r0 - z * i1;
    spin->re[0] = c * r0 + k * hi0;
    spin->im[0] = c * i0 - k * hr0;
    spin->re[1] = c * r1 + k * hi1;
    spin->im[1] = c * i1 - k * hr1;
    spin->time += dt;
}

double rabi_flipped(const RabiSpin *spin)
{
    return spin->re[1] * spin->re[1] + spin->im[1] * spin->im[1];
}

double rabi_norm(const RabiSpin *spin)
{
    return spin->re[0] * spin->re[0] + spin->im[0] * spin->im[0] + rabi_flipped(spin);
}

double rabi_formula(const RabiDrive *drive, double t)
{
    double off = drive->drive - drive->splitting;
    double rate = hypot(drive->strength, off);
    if (!(rate > 0.0)) {
        return rate == 0.0 ? 0.0 : NAN;
    }
    double share = drive->strength / rate, s = sin(0.5 * rate * t);
    return share * share * s * s;
}
