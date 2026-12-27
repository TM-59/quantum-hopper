#ifndef RABI_H
#define RABI_H

/* A spin 1/2 in a steady field and a turning one (handbook S39), hbar = 1:
 *     H(t) = 1/2 [ splitting             strength e^(-i drive t) ]
 *                [ strength e^(i drive t)            -splitting  ]. */
typedef struct {
    double splitting; /* omega_0, the distance of the levels */
    double drive;     /* omega, the frequency of the turning field */
    double strength;  /* Omega, at least 0 */
    int swinging;     /* 1: the field swings along one axis, 2 strength cos(drive t), instead */
} RabiDrive;

typedef struct {
    double re[2], im[2]; /* amplitudes of the upper and the lower state */
    double time;
} RabiSpin;

/* The spin in the upper state at t = 0. Returns 0, or -1 for a drive with a negative strength or a
 * value that is not finite. */
int rabi_start(RabiSpin *spin, const RabiDrive *drive);
void rabi_step(RabiSpin *spin, const RabiDrive *drive, double dt);

/* Probability of the lower state. */
double rabi_flipped(const RabiSpin *spin);
double rabi_norm(const RabiSpin *spin);

/* The same probability from Rabi's formula at the time t. */
double rabi_formula(const RabiDrive *drive, double t);

#endif
