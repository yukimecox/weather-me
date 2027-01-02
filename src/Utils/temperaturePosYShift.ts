export const temperaturePosYShift = (factor: number) => ({
  marginTop: `calc(var(--tilt) * ${factor} + var(--temp-gap))`
});