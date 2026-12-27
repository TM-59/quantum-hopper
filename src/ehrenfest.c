#include "ehrenfest.h"

#include <math.h>

/* Not implemented yet: the averages are NaN, so every check against theory fails. */
void ehrenfest_well(Wave *w, double quartic) { w->v[0] = quartic; }
double ehrenfest_momentum(const Wave *w) { return NAN * w->dx; }
double ehrenfest_force(const Wave *w) { return NAN * w->dx; }

EhrenfestSpread ehrenfest_spread(const Wave *w)
{
    return (EhrenfestSpread){NAN * w->dx, NAN * w->dx};
}
