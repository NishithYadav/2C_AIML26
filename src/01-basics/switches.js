/**
 * Switch-statement examples: day names, seasons, and temperature conversion.
 */
export function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0: return "Sunday";
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        default: throw new RangeError("Day number must be between 0 and 6");
    }
}

export function getSeasonByMonth(month) {
    switch (month) {
        case 12: case 1: case 2: return "Winter";
        case 3: case 4: case 5: return "Spring";
        case 6: case 7: case 8: return "Summer";
        case 9: case 10: case 11: return "Autumn";
        default: throw new RangeError("Month must be between 1 and 12");
    }
}

export function convertTemperature(value, from, to) {
    const f = from.toUpperCase();
    const t = to.toUpperCase();
    if (f === t) return value;
    let celsius;
    switch (f) {
        case "C": celsius = value; break;
        case "F": celsius = (value - 32) * (5 / 9); break;
        case "K": celsius = value - 273.15; break;
        default: throw new Error(`Unknown unit: ${from}`);
    }
    switch (t) {
        case "C": return celsius;
        case "F": return celsius * (9 / 5) + 32;
        case "K": return celsius + 273.15;
        default: throw new Error(`Unknown unit: ${to}`);
    }
}
