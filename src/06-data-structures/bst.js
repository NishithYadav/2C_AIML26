class BSTNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

export class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    insert(value) {
        const insertNode = (node, val) => {
            if (!node) return new BSTNode(val);
            if (val < node.value) node.left = insertNode(node.left, val);
            else if (val > node.value) node.right = insertNode(node.right, val);
            return node;
        };
        this.root = insertNode(this.root, value);
        return this;
    }

    search(value) {
        let curr = this.root;
        while (curr) {
            if (value === curr.value) return true;
            curr = value < curr.value ? curr.left : curr.right;
        }
        return false;
    }

    delete(value) {
        const removeMin = (node) => {
            while (node.left) node = node.left;
            return node;
        };
        const deleteNode = (node, val) => {
            if (!node) return null;
            if (val < node.value) node.left = deleteNode(node.left, val);
            else if (val > node.value) node.right = deleteNode(node.right, val);
            else {
                if (!node.left) return node.right;
                if (!node.right) return node.left;
                const successor = removeMin(node.right);
                node.value = successor.value;
                node.right = deleteNode(node.right, successor.value);
            }
            return node;
        };
        this.root = deleteNode(this.root, value);
    }

    inorder(node = this.root, out = []) {
        if (!node) return out;
        this.inorder(node.left, out);
        out.push(node.value);
        this.inorder(node.right, out);
        return out;
    }

    preorder(node = this.root, out = []) {
        if (!node) return out;
        out.push(node.value);
        this.preorder(node.left, out);
        this.preorder(node.right, out);
        return out;
    }

    levelOrder() {
        if (!this.root) return [];
        const q = [this.root];
        const out = [];
        while (q.length) {
            const node = q.shift();
            out.push(node.value);
            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
        }
        return out;
    }
}
