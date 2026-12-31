/**
 * Conditional classification utilities for grading and BMI.
 */
export function classifyGrade(score) {
    if (typeof score !== "number" || Number.isNaN(score) || score < 0 || score > 100) {
        throw new RangeError("Score must be a number between 0 and 100");
    }
    if (score >= 90) return { grade: "A+", remark: "Outstanding" };
    if (score >= 80) return { grade: "A", remark: "Excellent" };
    if (score >= 70) return { grade: "B", remark: "Very Good" };
    if (score >= 60) return { grade: "C", remark: "Good" };
    if (score >= 50) return { grade: "D", remark: "Average" };
    if (score >= 40) return { grade: "E", remark: "Pass" };
    return { grade: "F", remark: "Fail" };
}

export function classifyBMI(weightKg, heightMeters) {
    if (weightKg <= 0 || heightMeters <= 0) {
        throw new RangeError("Weight and height must be positive");
    }
    const bmi = Number((weightKg / (heightMeters ** 2)).toFixed(2));
    if (bmi < 18.5) return { bmi, category: "Underweight" };
    if (bmi < 25) return { bmi, category: "Normal" };
    if (bmi < 30) return { bmi, category: "Overweight" };
    return { bmi, category: "Obese" };
}
