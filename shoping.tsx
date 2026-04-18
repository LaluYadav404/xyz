import React, { useState } from "react";

interface Product {
    id: number;
    name: string;
    price: number;
}

function ProductItem(props: {
    item: Product;
    removeItem: (id: number) => void;
    addCart: (item: Product) => void;
}) {
    function viewProduct() {
        alert(props.item.name);
    }

    return (
        <div>
            <h3>{props.item.name}</h3>
            <p>Price: ₹{props.item.price}</p>

            <button onClick={viewProduct}>View</button>
            <button onClick={() => props.removeItem(props.item.id)}>Delete</button>
            <button onClick={() => props.addCart(props.item)}>Add to Cart</button>

            <hr />
        </div>
    );
}

function ShoppingApp() {
    const [products, setProducts] = useState<Product[]>([
        { id: 1, name: "Phone", price: 20000 },
        { id: 2, name: "Laptop", price: 50000 },
        { id: 3, name: "Headphones", price: 3000 }
    ]);

    const [cart, setCart] = useState<Product[]>([]);

    function removeItem(id: number) {
        const newProducts = products.filter((item) => item.id !== id);
        setProducts(newProducts);
    }

    function addCart(item: Product) {
        setCart([...cart, item]);
    }

    return (
        <div>
            <h2>Shopping App</h2>

            {products.map((item) => (
                <ProductItem
                    key={item.id}
                    item={item}
                    removeItem={removeItem}
                    addCart={addCart}
                />
            ))}

            <h2>Cart Items</h2>

            {cart.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                cart.map((item, index) => (
                    <div key={index}>
                        <p>{item.name} - ₹{item.price}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default ShoppingApp;