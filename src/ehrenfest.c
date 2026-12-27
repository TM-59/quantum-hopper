#include "ehrenfest.h"

#include <math.h>

void ehrenfest_well(Wave *w, double quartic)
{
    for (int j = 0; j < w->n; j++) {
        double x = wave_x(w, j);
        w->v[j] = 0.5 * x * x + 0.25 * quartic * x * x * x * x;
    }
}

double ehrenfest_momentum(const Wave *w)
{
    /* <psi| -i (psi[j+1] - psi[j-1]) / (2 dx)>, both neighbours of every pair together. */
    double sum = 0.0;
    for (int j = 0; j + 1 < w->n; j++) {
        sum += cimag(conj(w->psi[j]) * w->psi[j + 1]);
    }
    return sum;
}

double ehrenfest_force(const Wave *w)
{
    double sum = 0.0;
    for (int j = 0; j + 1 < w->n; j++) {
        sum -= (w->v[j + 1] - w->v[j]) * creal(conj(w->psi[j]) * w->psi[j + 1]);
    }
    return sum;
}

EhrenfestSpread ehrenfest_spread(const Wave *w)
{
    /* <p^2> is twice the kinetic energy, the sum of |psi[j+1] - psi[j]|^2 / dx^2. */
    double square = 0.0, mean = ehrenfest_momentum(w);
    for (int j = 0; j + 1 < w->n; j++) {
        double complex step = w->psi[j + 1] - w->psi[j];
        square += creal(step * conj(step)) / w->dx;
    }
    return (EhrenfestSpread){sqrt(wave_variance_x(w)), sqrt(square - mean * mean)};
}
