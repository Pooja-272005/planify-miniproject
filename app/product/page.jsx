






"use client";
import React, { useState } from "react";

const products = [
  { id: 1, name: "Harry Potter and the Sorcerer's Stone", image: "/product/images1.jpeg", price: 350, rating: 4.8 },
  { id: 2, name: "The Hobbit", image: "/product/image3.jpeg", price: 400, rating: 4.7 },
  { id: 3, name: "1984", image: "/product/image2.jpeg", price: 300, rating: 4.6 },
  { id: 4, name: "To Kill a Mockingbird", image: "/product/images4.jpeg", price: 380, rating: 4.9 },
  { id: 5, name: "Pride and Prejudice", image: "/product/images5.jpeg", price: 320, rating: 4.5 },
  { id: 6, name: "The Great Gatsby", image: "/product/images6.jpeg", price: 350, rating: 4.4 },
  { id: 7, name: "Moby Dick", image: "/product/images7.jpeg", price: 450, rating: 4.2 },
  { id: 8, name: "The Catcher in the Rye", image: "/product/images8.jpeg", price: 360, rating: 4.3 },
  { id: 9, name: "Little Women", image: "/product/images9.jpeg", price: 340, rating: 4.6 },
  { id: 10, name: "The Alchemist", image: "/product/images10.jpeg", price: 370, rating: 4.7 },  { id: 5, name: "Pride and Prejudice", image: "/product/images5.jpeg", price: 320, rating: 4.5 },
  { id: 11, name: "The Great Gatsby", image: "/product/images6.jpeg", price: 350, rating: 4.4 },
  { id: 12, name: "Moby Dick", image: "/product/images7.jpeg", price: 450, rating: 4.2 },
  { id: 13, name: "The Catcher in the Rye", image: "/product/images8.jpeg", price: 360, rating: 4.3 },
  { id: 14, name: "Little Women", image: "/product/images9.jpeg", price: 340, rating: 4.6 },
  { id: 15, name: "The Alchemist", image: "/product/images10.jpeg", price: 370, rating: 4.7 },
];

export default function ProductPage() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    setMessage(`✅ ${product.name} added to cart!`);
    setTimeout(() => setMessage(""), 2000);
  };

  const handleRemoveFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
    setMessage(`❌ Product removed from cart`);
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "'Segoe UI', sans-serif",
        backgroundColor: "#f2f2f2",
        minHeight: "100vh",
        color: "black",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "2rem",
          color: "black",
        }}
      >
        🛍️ Book Store
      </h2>

      {message && (
        <div
          style={{
            backgroundColor: message.includes("✅") ? "#4CAF50" : "#e53935",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            textAlign: "center",
            margin: "0 auto 25px auto",
            width: "fit-content",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            fontWeight: "bold",
            transition: "opacity 0.3s ease",
          }}
        >
          {message}
        </div>
      )}

     


      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", // box width 220px min
    justifyContent: "center", // center grid if few items
    gap: "20px",
  }}
>
  {products.map((product) => (
    <div
      key={product.id}
      style={{
        maxWidth: "220px", // ✅ max width for each box
        width: "100%",
        backgroundColor: "#fff",
        padding: "15px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        transition:
          "transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease",
        margin: "0 auto", // center the box inside the grid cell
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
        e.currentTarget.style.backgroundColor = "azure";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
        e.currentTarget.style.backgroundColor = "#fff";
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "10px",
          marginBottom: "10px",
        }}
      />
      <h3 style={{ marginBottom: "8px", fontSize: "1.1rem", fontWeight: "bold" }}>
        {product.name}
      </h3>
      <p style={{ margin: "4px 0", fontWeight: "bold" }}>₹{product.price}</p>
      <p style={{ margin: "4px 0", color: "#ff6347" }}>⭐ {product.rating}</p>
     

      <button
  onClick={() => handleAddToCart(product)}
  disabled={cart.some((item) => item.id === product.id)} // ✅ disables button if already in cart
  style={{
    marginTop: "8px",
    padding: "8px 16px",
    backgroundColor: cart.some((item) => item.id === product.id) ? "gray" : "green", // ✅ change color
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: cart.some((item) => item.id === product.id) ? "not-allowed" : "pointer",
    fontSize: "1rem",
    width: "100%",
  }}
>
  {cart.some((item) => item.id === product.id) ? "Added ✅" : "Add to Cart"}
</button>

    </div>
  ))}
</div>

<div style={{ marginTop: "40px" }}>
  <h3 style={{ marginBottom: "15px" }}>🛒 Cart Items ({cart.length})</h3>
  {cart.length === 0 ? (
    <p style={{ color: "#555" }}>Your cart is empty.</p>
  ) : (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {cart.map((item, index) => (
        <li
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#fff",
            padding: "10px 15px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
            marginBottom: "10px",
          }}
        >
          {/* Image + name + price */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "50px",
                height: "50px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
            <div>
              <p style={{ margin: 0, fontWeight: "bold" }}>{item.name}</p>
              <p style={{ margin: 0, color: "#555" }}>₹{item.price}</p>
            </div>
          </div>

          <button
            onClick={() => handleRemoveFromCart(item.id)}
            style={{
              backgroundColor: "#e53935",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  )}
</div>
    </div>
  );
}
