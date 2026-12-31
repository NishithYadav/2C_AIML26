export class AppConfig {
    static #instance = null;

    constructor(settings = {}) {
        if (AppConfig.#instance) return AppConfig.#instance;
        this.settings = { ...settings };
        AppConfig.#instance = this;
    }

    static getInstance() {
        if (!AppConfig.#instance) AppConfig.#instance = new AppConfig();
        return AppConfig.#instance;
    }

    static resetForTests() {
        AppConfig.#instance = null;
    }
}

export function createNotification(type, message) {
    const builders = {
        email: (m) => ({ channel: "email", subject: "Alert", body: m }),
        sms: (m) => ({ channel: "sms", text: m.slice(0, 160) }),
        push: (m) => ({ channel: "push", title: "Notification", body: m })
    };
    const build = builders[type];
    if (!build) throw new Error(`Unknown notification type: ${type}`);
    return build(message);
}
