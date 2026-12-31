import { delay } from "./timing.js";

export function createMockApi(seed = []) {
    const records = new Map(seed.map((item) => [item.id, { ...item }]));

    return {
        async list(latencyMs = 5) {
            await delay(latencyMs);
            return [...records.values()].map((r) => ({ ...r }));
        },
        async get(id, latencyMs = 5) {
            await delay(latencyMs);
            const item = records.get(id);
            if (!item) throw new Error(`Record ${id} not found`);
            return { ...item };
        },
        async create(item, latencyMs = 5) {
            await delay(latencyMs);
            records.set(item.id, { ...item });
            return { ...item };
        },
        async remove(id, latencyMs = 5) {
            await delay(latencyMs);
            return records.delete(id);
        }
    };
}
