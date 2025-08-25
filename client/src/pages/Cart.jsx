import React from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, updateQty, clearCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <img src={item.image || "/placeholder.jpg"} alt={item.name} />
              <p>{item.name}</p>
              <p>${item.price}</p>
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => updateQty(item._id, Number(e.target.value))}
                style={{ width: "60px" }}
              />
              <button className="btn" onClick={() => removeFromCart(item._id)}>
                Remove
              </button>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
          <button className="btn" onClick={clearCart}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
