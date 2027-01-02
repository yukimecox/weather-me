import { DateTime } from "luxon";

export const convertToDayOfWeekNumberShorthand = (date: string): string => {
  return DateTime.fromISO(date).toFormat("ccc d");
};