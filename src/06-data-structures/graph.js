export class Graph {
    constructor(directed = false) {
        this.directed = directed;
        this.adj = new Map();
    }

    addVertex(v) {
        if (!this.adj.has(v)) this.adj.set(v, []);
    }

    addEdge(u, v) {
        this.addVertex(u);
        this.addVertex(v);
        this.adj.get(u).push(v);
        if (!this.directed) this.adj.get(v).push(u);
    }

    bfs(start) {
        if (!this.adj.has(start)) return [];
        const visited = new Set([start]);
        const queue = [start];
        const order = [];
        while (queue.length) {
            const curr = queue.shift();
            order.push(curr);
            for (const next of this.adj.get(curr)) {
                if (!visited.has(next)) {
                    visited.add(next);
                    queue.push(next);
                }
            }
        }
        return order;
    }

    dfs(start, visited = new Set(), order = []) {
        if (!this.adj.has(start) || visited.has(start)) return order;
        visited.add(start);
        order.push(start);
        for (const next of this.adj.get(start)) {
            this.dfs(next, visited, order);
        }
        return order;
    }

    shortestPath(start, target) {
        if (!this.adj.has(start) || !this.adj.has(target)) return null;
        const queue = [[start]];
        const visited = new Set([start]);
        while (queue.length) {
            const path = queue.shift();
            const node = path[path.length - 1];
            if (node === target) return path;
            for (const next of this.adj.get(node)) {
                if (!visited.has(next)) {
                    visited.add(next);
                    queue.push([...path, next]);
                }
            }
        }
        return null;
    }
}
