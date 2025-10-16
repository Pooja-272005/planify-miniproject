"use client";

import React, { useState } from "react";

function User() {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",           
        justifyContent: "center",  
        alignItems: "center",     
        padding: "20px",
        fontFamily: "Segoe UI, sans-serif",
        backgroundColor: "#0d0d0eff",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          width: "100%",
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
          padding: "30px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#333", marginBottom: "20px" }}>👤 User List</h2>

        <button
          onClick={getUsers}
          style={{
            backgroundColor: "#e393c1ff",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            marginBottom: "25px",
          }}
        >
          Load Users
        </button>

        <ul style={{ listStyleType: "none", padding: 0 }}>
          {users.map((user) => (
            <li
              key={user.id}
              style={{
                backgroundColor: "#f8f7f4ff",
                margin: "10px 0",
                padding: "12px",
                borderRadius: "6px",
                fontWeight: "bold",
                fontSize: "18px",
                color: "#333",
              }}
            >
              {user.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default User;
