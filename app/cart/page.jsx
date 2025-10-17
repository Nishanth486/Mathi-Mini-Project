"use client";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart, clearCart } from "../redux/cartSlice";
import Image from "next/image";

export default function CartPage() {
  const cart = useSelector((state) => state.cart.list);
  const dispatch = useDispatch();
  const totalPrice = cart.reduce((t, i) => t + i.price * i.quantity, 0).toFixed(2);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>Your Cart</h1>
      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty.</p>
      ) : (
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {cart.map((item) => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "20px", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
              <Image src={item.Image} alt={item.name} width={150} height={100} style={{ borderRadius: "5px" }} />
              <div style={{ flexGrow: 1 }}>
                <h3 style={{ margin: "0 0 10px 0" }}>{item.name}</h3>
                <p style={{ margin: 0 }}>${item.price} × {item.quantity} = <strong>${(item.price * item.quantity).toFixed(2)}</strong></p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button onClick={() => dispatch(removeFromCart(item.id))} style={{ padding: "5px 10px", border: "1px solid #ccc", borderRadius: "5px", cursor: "pointer" }}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(addToCart(item))} style={{ padding: "5px 10px", border: "1px solid #ccc", borderRadius: "5px", cursor: "pointer" }}>+</button>
              </div>
            </div>
          ))}
          <div style={{ textAlign: "right", marginTop: "20px" }}>
            <h2>Total Price: ${totalPrice}</h2>
            <button onClick={() => dispatch(clearCart())} style={{ padding: "10px 20px", border: "none", borderRadius: "5px", backgroundColor: "#dc3545", color: "white", cursor: "pointer" }}>Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  );
}
