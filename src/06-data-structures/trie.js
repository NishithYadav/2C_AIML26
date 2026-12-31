class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}

export class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let curr = this.root;
        for (const ch of word.toLowerCase()) {
            if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
            curr = curr.children.get(ch);
        }
        curr.isEnd = true;
    }

    #traverse(prefix) {
        let curr = this.root;
        for (const ch of prefix.toLowerCase()) {
            if (!curr.children.has(ch)) return null;
            curr = curr.children.get(ch);
        }
        return curr;
    }

    search(word) {
        const node = this.#traverse(word);
        return Boolean(node && node.isEnd);
    }

    startsWith(prefix) {
        return Boolean(this.#traverse(prefix));
    }

    autocomplete(prefix) {
        const start = this.#traverse(prefix);
        if (!start) return [];
        const results = [];
        const dfs = (node, path) => {
            if (node.isEnd) results.push(path);
            for (const [ch, child] of node.children.entries()) {
                dfs(child, path + ch);
            }
        };
        dfs(start, prefix.toLowerCase());
        return results;
    }
}
