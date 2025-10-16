"use client";

import React, { useState } from "react";

function Feedback() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Feedback submitted:", { name, message });

    setSubmitted(true);
    setName("");
    setMessage("");
  };

  return (
    <div
      style={{
        backgroundColor: "#302a2aff",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          padding: "35px 30px",
          textAlign: "center",

          // 🔥 Enhanced Box Shadow
          boxShadow: `
            0 4px 6px rgba(215, 49, 184, 0.1),
            0 10px 20px rgba(0, 0, 0, 0.05)
          `,

          transition: "box-shadow 0.3s ease",
        }}
      >
        <h2 style={{ color: "#222", marginBottom: "24px", fontWeight: "600" }}>
          📝 Feedback Form
        </h2>

        {submitted ? (
          <p
            style={{
              color: "#111111ff",
              fontSize: "17px",
              background: "#e8f5e9",
              padding: "12px",
              borderRadius: "6px",
              fontWeight: "500",
            }}
          >
            ✅ Thank you for your feedback!
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                padding: "12px",
                width: "100%",
                marginBottom: "15px",
                border: "1px solid #f284d1ff",
                borderRadius: "8px",
                outline: "none",
                fontSize: "15px",
              }}
            />

            <textarea
              placeholder="Your Feedback"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              style={{
                padding: "12px",
                width: "100%",
                border: "1px solid #e993dcff",
                borderRadius: "8px",
                fontSize: "15px",
                outline: "none",
                resize: "vertical",
                marginBottom: "20px",
              }}
            ></textarea>

            <button
              type="submit"
              style={{
                backgroundColor: "#388e3c",
                color: "#fff",
                padding: "10px 24px",
                fontSize: "15px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "background-color 0.3s ease",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#2e7d32")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#388e3c")}
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Feedback;