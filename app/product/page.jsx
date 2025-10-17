"use client";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../redux/cartSlice";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function ProductPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.list);
  const router = useRouter();

  const products = [
    { id: 1, name: "Ford Mustang", price: 55000, Image: "/mustang-front.jpeg" },
    { id: 2, name: "Mitsubishi Lancer", price: 35000, Image: "/Lancer-front.jpeg" },
    { id: 3, name: "BMW M3", price: 75000, Image: "/BMW-M3-front.jpeg" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>Our Cars</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "40px", flexWrap: "wrap" }}>
        {products.map((product) => {
          const cartItem = cart.find((i) => i.id === product.id);
          return (
            <div key={product.id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "20px", width: "300px", textAlign: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
              <Image
                src={product.Image}
                alt={product.name}
                width={250}
                height={150}
                style={{ borderRadius: "5px", marginBottom: "15px" }}
              />
              <h3>{product.name}</h3>
              <p style={{ fontSize: "1.2rem", fontWeight: "bold", margin: "10px 0" }}>${product.price}</p>
              {!cartItem ? (
                <button
                  onClick={() => dispatch(addToCart(product))}
                  style={{ backgroundColor: "#0070f3", color: "white", border: "none", padding: "10px 20px", borderRadius: "5px", cursor: "pointer" }}
                >
                  Add to Cart
                </button>
              ) : (
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
                  <button
                    onClick={() => dispatch(removeFromCart(product.id))}
                    style={{ padding: "5px 10px", border: "1px solid #ccc", borderRadius: "5px", cursor: "pointer" }}
                  >
                    -
                  </button>
                  <span>{cartItem.quantity}</span>
                  <button
                    onClick={() => dispatch(addToCart(product))}
                    style={{ padding: "5px 10px", border: "1px solid #ccc", borderRadius: "5px", cursor: "pointer" }}
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
