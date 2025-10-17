"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function HomePage() {
  const router = useRouter();

  return (
    <div style={{ textAlign: "center", padding: "50px 20px" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
        Welcome to the Car Store
      </h1>
      <p style={{ fontSize: "1.2rem", marginBottom: "40px" }}>
        Find your dream car today.
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "40px" }}>
        <div style={{ width: "30%" }}>
          <Image src="/mustang.jpeg" alt="Mustang" width={300} height={200} style={{ borderRadius: "10px" }} />
        </div>
        <div style={{ width: "30%" }}>
          <Image src="/lancer.jpeg" alt="Lancer" width={300} height={200} style={{ borderRadius: "10px" }} />
        </div>
        <div style={{ width: "30%" }}>
          <Image src="/BMW M3.jpeg" alt="BMW M3" width={300} height={200} style={{ borderRadius: "10px" }} />
        </div>
      </div>
      <button
        onClick={() => router.push("/product")}
        style={{
          padding: "15px 30px",
          fontSize: "1.2rem",
          cursor: "pointer",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Browse Cars
      </button>
    </div>
  );
}
