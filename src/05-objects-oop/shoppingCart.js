export class Product {
    constructor(sku, name, price) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }
}

export class ShoppingCart {
    constructor() {
        this.items = new Map();
    }

    add(product, qty = 1) {
        if (qty <= 0) throw new RangeError("Quantity must be positive");
        const entry = this.items.get(product.sku);
        if (entry) entry.qty += qty;
        else this.items.set(product.sku, { product, qty });
    }

    remove(sku) {
        return this.items.delete(sku);
    }

    subtotal() {
        let sum = 0;
        for (const { product, qty } of this.items.values()) {
            sum += product.price * qty;
        }
        return sum;
    }

    total(taxRate = 0, discount = 0) {
        const afterDiscount = Math.max(0, this.subtotal() - discount);
        return Number((afterDiscount * (1 + taxRate)).toFixed(2));
    }

    itemCount() {
        let count = 0;
        for (const { qty } of this.items.values()) count += qty;
        return count;
    }
}
