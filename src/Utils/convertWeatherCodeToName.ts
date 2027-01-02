export const convertWeatherCodeToName = (code: number) => {
  switch (code) {
    case 0: { return "Clear day" }
    case 1: { return "Mostly Clear" }
    case 3: { return "Overcast" }
    case 51: { return "Light Drizzle" }
    case 53: { return "Moderate Drizzle" }
  }
};