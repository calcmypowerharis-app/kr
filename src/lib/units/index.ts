/**
 * Centralized Electrical & Energy Unit Conversion Utilities
 * CalcMyPower.com
 */

// Power conversions
export function wattsToKilowatts(watts: number): number {
  return watts / 1000;
}

export function kilowattsToWatts(kilowatts: number): number {
  return kilowatts * 1000;
}

export function horsepowerToWatts(hp: number): number {
  return hp * 745.7;
}

export function wattsToHorsepower(watts: number): number {
  return watts / 745.7;
}

// Energy conversions
export function wattHoursToKilowattHours(wh: number): number {
  return wh / 1000;
}

export function kilowattHoursToWattHours(kwh: number): number {
  return kwh * 1000;
}

// Current & Capacity conversions
export function milliampsToAmps(ma: number): number {
  return ma / 1000;
}

export function ampsToMilliamps(a: number): number {
  return a * 1000;
}

export function milliampHoursToAmpHours(mah: number): number {
  return mah / 1000;
}

export function ampHoursToMilliampHours(ah: number): number {
  return ah * 1000;
}

// Battery stored energy (nominal)
export function calculateStoredEnergyWh(voltage: number, ampCapacityAh: number): number {
  return voltage * ampCapacityAh;
}

// Time formatting for display
export function formatHoursToHoursMinutes(decimalHours: number): {
  hours: number;
  minutes: number;
  formattedText: string;
} {
  if (isNaN(decimalHours) || decimalHours <= 0) {
    return { hours: 0, minutes: 0, formattedText: "0 min" };
  }

  const totalMinutes = Math.round(decimalHours * 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return { hours, minutes, formattedText: `${minutes} min` };
  }
  if (minutes === 0) {
    return { hours, minutes, formattedText: `${hours} hr` };
  }
  return { hours, minutes, formattedText: `${hours} hr ${minutes} min` };
}

// Standard ampere ratings for fuses and inverse time circuit breakers (NEC 240.6(A)), up to 600A.
export const NEC_STANDARD_BREAKER_RATINGS_AMPS: readonly number[] = [
  15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200,
  225, 250, 300, 350, 400, 450, 500, 600,
];

/**
 * Minimum overcurrent device rating for a continuous load on a standard
 * (non-100%-rated) breaker: I_load x 1.25, which is the same as loading the
 * breaker to 80% of its rating.
 */
export function continuousLoadMinimumBreakerAmps(loadAmps: number): number {
  if (!Number.isFinite(loadAmps) || loadAmps <= 0) return 0;
  return loadAmps * 1.25;
}

/**
 * Smallest NEC 240.6(A) standard rating that is at least the required amps.
 * Returns null when the requirement is 0 or above the 600A table range.
 */
export function nextStandardBreakerAmps(requiredAmps: number): number | null {
  if (!Number.isFinite(requiredAmps) || requiredAmps <= 0) return null;
  // Round to 0.01A first so floating point noise (e.g. 20.000000001) does not jump a size.
  const required = Math.round(requiredAmps * 100) / 100;
  return NEC_STANDARD_BREAKER_RATINGS_AMPS.find((rating) => rating >= required) ?? null;
}
