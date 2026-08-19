import { useState } from "react";
import productsData from "./MainProdData";
import { FiTrash2 } from "react-icons/fi";
import './CartSection.css';

const initialCart = productsData.slice(0, 3).map((product) => ({
    id: product.id,
    title: product.title,
    price: product.finalPrice,
    oldPrice: product.originalPrice,
    image: product.images[0],
    qty: product.quantity,
}));

export default function Cart() {
    const [cartItems, setCartItems] = useState(initialCart);

    const updateQuantity = (id, delta) => {
        setCartItems((items) =>
            items.map((item) =>
                item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
            )
        );
    };

    const removeItem = (id) => {
        setCartItems((items) => items.filter((item) => item.id !== id));
    };

    const originalTotal = cartItems.reduce((sum, item) => sum + item.oldPrice * item.qty, 0);
    const finalTotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = originalTotal - finalTotal;

    return (
        <div className="Cart">
            <div className="Cart-Items">
                {cartItems.map((item) => (
                    <div className="Cart-Item" key={item.id}>
                        <img src={item.image} alt={item.title} className="CartItem-Img" />
                        <div className="Cart-Item-Det">
                            <div className="CartItem-Top">
                                <h1 className="CartItem-Title">{item.title}</h1>
                                <button className="CartItem-btn" onClick={() => removeItem(item.id)}>
                                    <FiTrash2 />
                                </button>
                            </div>
                            <p>
                                ₹{item.price.toLocaleString()} <s>₹{item.oldPrice.toLocaleString()}</s>
                            </p>
                            <div className="Cart-Qty">
                                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                                <span>{item.qty}</span>
                                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="Cart-Summary">
                <h2>Order Summary ({cartItems.length} items)</h2>
                <div className="Summary-Row">
                    <span>Original Price</span>
                    <span>₹{originalTotal.toLocaleString()}</span>
                </div>
                <div className="Discount-Row">
                    <span>Discount</span>
                    <span>- ₹{discount.toLocaleString()}</span>
                </div>
                <div className="Delivery-Row">
                    <span>Delivery</span>
                    <span>Free</span>
                </div>
                <hr />
                <div className="TotalPrice-Row">
                    <span>Final Price</span>
                    <span>₹{finalTotal.toLocaleString()}</span>
                </div>
                <button className="CheckOut-Btn">Checkout</button>
            </div>
        </div>
    );
}