

// "use client";

// import React, { useState } from "react";

// function Feedback() {
//   const [name, setName] = useState("");
//   const [message, setMessage] = useState("");
//   const [feedbacks, setFeedbacks] = useState([]); // ✅ store all feedback

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const newFeedback = { name, message, id: Date.now() };
//     setFeedbacks([newFeedback, ...feedbacks]); // add to feedback list
//     setName("");
//     setMessage("");
//   };

//   return (
//     <div
//       style={{
//         backgroundColor: "#302a2aff",
//         minHeight: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "flex-start",
//         padding: "20px",
//         fontFamily: "'Segoe UI', sans-serif",
//       }}
//     >
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "500px",
//           backgroundColor: "#ffffff",
//           borderRadius: "12px",
//           padding: "35px 30px",
//           textAlign: "center",
//           boxShadow: `0 4px 6px rgba(215, 49, 184, 0.1), 0 10px 20px rgba(0, 0, 0, 0.05)`,
//           transition: "box-shadow 0.3s ease",
//           marginBottom: "30px",
//         }}
//       >
//         <h2 style={{ color: "#222", marginBottom: "24px", fontWeight: "600" }}>
//           📝 Feedback Form
//         </h2>

//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Your Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//             style={{
//               padding: "12px",
//               width: "100%",
//               marginBottom: "15px",
//               border: "1px solid #f284d1ff",
//               borderRadius: "8px",
//               outline: "none",
//               fontSize: "15px",
//             }}
//           />

//           <textarea
//             placeholder="Your Feedback"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             required
//             rows={4}
//             style={{
//               padding: "12px",
//               width: "100%",
//               border: "1px solid #e993dcff",
//               borderRadius: "8px",
//               fontSize: "15px",
//               outline: "none",
//               resize: "vertical",
//               marginBottom: "20px",
//             }}
//           ></textarea>

//           <button
//             type="submit"
//             style={{
//               backgroundColor: "#388e3c",
//               color: "#fff",
//               padding: "10px 24px",
//               fontSize: "15px",
//               border: "none",
//               borderRadius: "6px",
//               cursor: "pointer",
//               transition: "background-color 0.3s ease",
//             }}
//             onMouseOver={(e) => (e.target.style.backgroundColor = "#2e7d32")}
//             onMouseOut={(e) => (e.target.style.backgroundColor = "#388e3c")}
//           >
//             Submit
//           </button>
//         </form>
//       </div>

//       {/* Show all feedbacks */}
//       {/* <div
//         style={{
//           width: "100%",
//           maxWidth: "500px",
//         }}
//       >
//         <h3 style={{ color: "#eabfceff", marginBottom: "15px" }}>📬 submitted Feedbacks</h3>
//         {feedbacks.length === 0 ? (
//           <p style={{ color: "#0a0a0aff" }}>No feedbacks yet.</p>
//         ) : (
//           feedbacks.map((fb) => (
//             <div
//               key={fb.id}
//               style={{
//                 backgroundColor: "#334c27ff",
//                 borderRadius: "8px",
//                 padding: "12px 15px",
//                 marginBottom: "12px",
//                 boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
//               }}
//             >
//               <p style={{ margin: "0 0 6px 0", fontWeight: "bold" }}>{fb.name}</p>
//               <p style={{ margin: 0, color: "#1c1a1aff" }}>{fb.message}</p>
//             </div> */}
//             {/* Show all feedbacks */}
// <div
//   style={{
//     display: "flex",             // ✅ flexbox
//     flexDirection: "column",     // stack feedbacks vertically
//     alignItems: "center",        // center horizontally
//     width: "100%",
//   }}
// >
//   <h3 style={{ color: "#eabfceff", marginBottom: "15px" }}>📬 Submitted Feedbacks</h3>
//   {feedbacks.length === 0 ? (
//     <p style={{ color: "#0a0a0aff" }}>No feedbacks yet.</p>
//   ) : (
//     feedbacks.map((fb) => (
//       <div
//         key={fb.id}
//         style={{
//           backgroundColor: "#334c27ff",
//           borderRadius: "8px",
//           padding: "12px 15px",
//           marginBottom: "12px",
//           boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
//           width: "100%",           // make feedback box full width
//           maxWidth: "500px",       // but not too wide
//         }}
//       >
//         <p style={{ margin: "0 0 6px 0", fontWeight: "bold", color: "#fff" }}>{fb.name}</p>
//         <p style={{ margin: 0, color: "#e0e0e0" }}>{fb.message}</p>
//       </div>
//     ))
//   )}
// </div>

//           ))}
//         )}
//       </div> 
//     </div>
//   );
// } 
// export default Feedback;










"use client";

import React, { useState } from "react";

function Feedback() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFeedback = { name, message, id: Date.now() };
    setFeedbacks([newFeedback, ...feedbacks]);
    setName("");
    setMessage("");
  };

  return (
    <div
      style={{
        backgroundColor: "#302a2aff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center", // ✅ center vertically
        padding: "20px",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Feedback Form */}
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          padding: "35px 30px",
          textAlign: "center",
          boxShadow: `0 4px 6px rgba(215, 49, 184, 0.1), 0 10px 20px rgba(0, 0, 0, 0.05)`,
          marginBottom: "30px",
        }}
      >
        <h2 style={{ color: "#222", marginBottom: "24px", fontWeight: "600" }}>
          
          📝 Feedback Form
        </h2>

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
      </div>

      {/* Submitted Feedbacks */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <h3 style={{ color: "#eabfceff", marginBottom: "15px" }}>📬 Submitted Feedbacks</h3>
        {feedbacks.length === 0 ? (
          <p style={{ color: "#0a0a0aff" }}>No feedbacks yet.</p>
        ) : (
          feedbacks.map((fb) => (
            <div
              key={fb.id}
              style={{
                backgroundColor: "#334c27ff",
                borderRadius: "8px",
                padding: "12px 15px",
                marginBottom: "12px",
                boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
                width: "100%",
                maxWidth: "500px",
              }}
            >
              <p style={{ margin: "0 0 6px 0", fontWeight: "bold", color: "#fff" }}>{fb.name}</p>
              <p style={{ margin: 0, color: "#e0e0e0" }}>{fb.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Feedback;
