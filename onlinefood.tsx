class Order {
    public customerName: string;
    private orderId: string;
    private amount: number;
    private isDelivered: boolean;

    constructor(customerName: string, orderId: string, amount: number, isDelivered: boolean = false) {
        this.customerName = customerName;
        this.orderId = orderId;
        this.amount = amount;
        this.isDelivered = isDelivered;
    }

    getOrderId(): string {
        return this.orderId;
    }

    getAmount(): number {
        return this.amount;
    }

    getDeliveryStatus(): boolean {
        return this.isDelivered;
    }

    addAmount(value: number): void;
    addAmount(value: number, note: string): void;
    addAmount(value: number, note?: string): void {
        this.amount += value;

        if (note) {
            console.log(note);
        }
    }

    markAsDelivered(): void {
        this.isDelivered = true;
    }

    applyDiscount(percent: number): void {
        this.amount = this.amount - (this.amount * percent / 100);
    }

    toString(): string {
        return `Order[name=${this.customerName}, id=${this.orderId}, amount=${this.amount}, delivered=${this.isDelivered}]`;
    }
}

let o1 = new Order("Riya", "101", 500);
let o2 = new Order("Aman", "102", 800);
let o3 = new Order("Neha", "103", 600);

o1.addAmount(200);
o2.addAmount(300, "Extra food added");
o3.applyDiscount(10);
o1.markAsDelivered();

let orders: Order[] = [o1, o2, o3];

for (let o of orders) {
    console.log(o.toString());
}

let highest = orders[0];

for (let o of orders) {
    if (o.getAmount() > highest.getAmount()) {
        highest = o;
    }
}

console.log("Highest Amount Order:");
console.log(highest.toString());

let deliveredCount = 0;

for (let o of orders) {
    if (o.getDeliveryStatus()) {
        deliveredCount++;
    }
}

console.log("Delivered Orders Count: " + deliveredCount);