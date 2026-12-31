export class MiniRouter {
    #routes = [];

    add(pattern, handler) {
        const keys = [];
        const regexStr = pattern.replace(/:([a-zA-Z0-9_]+)/g, (_, key) => {
            keys.push(key);
            return "([^/]+)";
        });
        this.#routes.push({ pattern, regex: new RegExp(`^${regexStr}$`), keys, handler });
        return this;
    }

    match(path) {
        const clean = path.replace(/^#/, "") || "/";
        for (const route of this.#routes) {
            const m = clean.match(route.regex);
            if (m) {
                const params = {};
                route.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
                return { handler: route.handler, params, pattern: route.pattern };
            }
        }
        return null;
    }
}
