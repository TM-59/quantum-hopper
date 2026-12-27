#ifndef EHRENFEST_H
#define EHRENFEST_H

#include "wave.h"

/* Averages of a packet (handbook S40 and S41), hbar = m = 1. */

/* Puts the well x^2 / 2 + quartic x^4 / 4 in place of the potential. */
void ehrenfest_well(Wave *w, double quartic);

/* The average momentum: central differences. */
double ehrenfest_momentum(const Wave *w);

/* The average force that goes with it: -(V[j+1] - V[j]) / dx between neighbouring points. */
double ehrenfest_force(const Wave *w);

typedef struct {
    double x, p; /* standard deviations of place and momentum */
} EhrenfestSpread;
EhrenfestSpread ehrenfest_spread(const Wave *w);

#endif
