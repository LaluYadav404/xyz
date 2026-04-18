interface Product<T> {
    id: T;
    name: string;
    basePrice: number;
    category: string;
    getDiscountedPrice(discount: number): number;
}

interface PaymentMethod {
    processPayment(amount: number): Promise<boolean>;
    validatePayment(): boolean;
    getTransactionId(): string;
}

class BaseProduct implements Product<string> {
    id: string;
    name: string;
    basePrice: number;
    category: string;

    constructor(id: string, name: string, basePrice: number, category: string) {
        this.id = id;
        this.name = name;
        this.basePrice = basePrice;
        this.category = category;
    }

    getDiscountedPrice(discount: number): number {
        return this.basePrice - (this.basePrice * discount / 100);
    }
}

class ElectronicsProduct extends BaseProduct {
    getDiscountedPrice(discount: number): number {
        if (discount > 20) {
            discount = 20;
        }

        return this.basePrice - (this.basePrice * discount / 100);
    }
}

class ClothingProduct extends BaseProduct {
    getDiscountedPrice(discount: number): number {
        if (discount > 30) {
            discount = 30;
        }

        if (this.basePrice > 2000) {
            discount += 5;
        }

        return this.basePrice - (this.basePrice * discount / 100);
    }
}

class Inventory<T extends { id: string }> {
    items: T[] = [];

    addItem(item: T): void {
        this.items.push(item);
    }

    removeItem(id: string): boolean {
        let oldLength = this.items.length;
        this.items = this.items.filter(item => item.id !== id);
        return oldLength !== this.items.length;
    }

    findById(id: string): T | undefined {
        return this.items.find(item => item.id === id);
    }

    getAllItems(): T[] {
        return this.items;
    }
}

class CreditCardPayment implements PaymentMethod {
    transactionId: string;

    constructor() {
        this.transactionId = "CC" + Date.now();
    }

    validatePayment(): boolean {
        return true;
    }

    async processPayment(amount: number): Promise<boolean> {
        return this.validatePayment();
    }

    getTransactionId(): string {
        return this.transactionId;
    }
}

class PayPalPayment implements PaymentMethod {
    transactionId: string;

    constructor() {
        this.transactionId = "PP" + Date.now();
    }

    validatePayment(): boolean {
        return true;
    }

    async processPayment(amount: number): Promise<boolean> {
        return this.validatePayment();
    }

    getTransactionId(): string {
        return this.transactionId;
    }
}

class Order {
    products: { product: Product<string>; quantity: number }[] = [];
    payment: PaymentMethod;

    constructor(payment: PaymentMethod) {
        this.payment = payment;
    }

    addProduct(product: Product<string>, quantity: number): void {
        this.products.push({ product, quantity });
    }

    calculateSubtotal(): number {
        let total = 0;

        for (let item of this.products) {
            total += item.product.getDiscountedPrice(10) * item.quantity;
        }

        return total;
    }

    async checkout(): Promise<{ success: boolean; transactionId: string }> {
        let total = this.calculateSubtotal();
        let success = await this.payment.processPayment(total);

        return {
            success: success,
            transactionId: this.payment.getTransactionId()
        };
    }
}

let p1 = new ElectronicsProduct("1", "Laptop", 50000, "Electronics");
let p2 = new ClothingProduct("2", "Jacket", 3000, "Clothing");

let inventory = new Inventory<BaseProduct>();
inventory.addItem(p1);
inventory.addItem(p2);

let payment = new CreditCardPayment();

let order = new Order(payment);
order.addProduct(p1, 1);
order.addProduct(p2, 2);

order.checkout().then(result => {
    console.log(result);
});