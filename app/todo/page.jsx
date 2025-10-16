"use client";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, removeTask } from "../redux/todoSlice";

function ToDo() {
  const [input, setInput] = useState("");
  const Tasks = useSelector((state) => state.todo.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() !== "") {
      dispatch(addTask(input));
      setInput("");
    }
  };

  const handleRemove = (taskText) => {
    dispatch(removeTask(taskText));
  };

  return (
    <div
      style={{
        backgroundColor: "black",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          backgroundColor: "#e9e1e7ff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#2c3e50", marginBottom: "20px" }}>📝 To-Do List</h2>

        {/* ✅ FIX #1 — added color: "black" inside input style */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            value={input}
            placeholder="Enter task"
            onChange={(e) => setInput(e.target.value)}
            style={{
              padding: "10px",
              width: "70%",
              borderRadius: "6px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "15px",
              backgroundColor: "white",
              color: "black", // 👈 this makes the text visible
            }}
          />
          <button
            onClick={handleAdd}
            style={{
              padding: "10px 16px",
              backgroundColor: "green",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>

        {Tasks.length === 0 ? (
          <p style={{ color: "#141313ff" }}>No tasks yet</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {Tasks.map((task, index) => (
              <li
                key={index}
                style={{
                  backgroundColor: "#f9f9f9",
                  padding: "10px 15px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                  color: "black",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ color: "black" }}>{task.text}</span>

                {/* ✅ FIX #2 — pass task.text to handleRemove */}
                <button
                  onClick={() => handleRemove(task.text)}
                  style={{
                    backgroundColor: "#e53935",
                    color: "white", // 👈 corrected from dark text to white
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

export default ToDo;
