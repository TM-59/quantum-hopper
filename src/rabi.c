#include "rabi.h"

#include <math.h>

/* Not implemented yet: every drive is refused, so every check against theory fails. */
int rabi_start(RabiSpin *spin, const RabiDrive *drive)
{
    *spin = (RabiSpin){{NAN, NAN}, {NAN, NAN}, 0.0};
    return drive->swinging ? -2 : -1;
}

void rabi_step(RabiSpin *spin, const RabiDrive *drive, double dt)
{
    spin->time += drive->swinging ? 0.0 : dt;
}

double rabi_flipped(const RabiSpin *spin) { return spin->re[1]; }
double rabi_norm(const RabiSpin *spin) { return spin->re[0]; }
double rabi_formula(const RabiDrive *drive, double t) { return NAN * drive->drive * t; }
