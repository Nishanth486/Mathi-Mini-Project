"use client";
import { useSelector } from "react-redux";
import Link from "next/link";

export default function Navbar() {
  const cart = useSelector((state) => state.cart.list);
  const cartCount = cart.reduce((t, i) => t + i.quantity, 0);

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 30px", background: "#2c3e50", color: "white", boxShadow: "0 2px 5px rgba(0,0,0,0.2)" }}>
      <div className="nav-left" style={{ fontSize: "1.8rem", fontWeight: "bold" }}>Car Store</div>
      <div className="nav-links" style={{ display: "flex", gap: "25px" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none", transition: "color 0.3s" }}>Home</Link>
        <Link href="/product" style={{ color: "white", textDecoration: "none", transition: "color 0.3s" }}>Product</Link>
        <Link href="/cart" style={{ color: "white", textDecoration: "none", transition: "color 0.3s" }}>Cart ({cartCount})</Link>
        <Link href="/feedback" style={{ color: "white", textDecoration: "none", transition: "color 0.3s" }}>Feedback</Link>
      </div>
    </nav>
  );
}
