export class StudentGradebook {
    constructor() {
        this.records = new Map();
    }

    addScore(student, subject, score) {
        if (score < 0 || score > 100) throw new RangeError("Score must be 0-100");
        if (!this.records.has(student)) this.records.set(student, {});
        this.records.get(student)[subject] = score;
    }

    getAverage(student) {
        const scores = Object.values(this.records.get(student) ?? {});
        if (scores.length === 0) return 0;
        return scores.reduce((s, x) => s + x, 0) / scores.length;
    }

    getGPA(student) {
        return Number((this.getAverage(student) / 25).toFixed(2));
    }

    getRankings() {
        return [...this.records.keys()]
            .map((student) => ({ student, average: this.getAverage(student), gpa: this.getGPA(student) }))
            .sort((a, b) => b.average - a.average);
    }
}
