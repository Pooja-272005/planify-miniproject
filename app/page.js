

// // "use client";

// // export default function HomePage() {
// //   return (
// //     <section
// //       style={{
// //         display: "flex",
// //         flexDirection: "column",
// //         justifyContent: "center",
// //         alignItems: "center",
// //         height: "100vh",
// //         padding: "40px 20px",
// //         textAlign: "center",
// //         backgroundColor: "#000", // solid black bg
// //         color: "#f8bbd0", // soft rose text
// //       }}
// //     >
// //       <div
// //         style={{
// //           backgroundColor: "#fff", // clean white card
// //           padding: "50px 35px",
// //           borderRadius: "18px",
// //           boxShadow: "0 10px 25px rgba(255, 105, 180, 0.25)", // soft pink glow
// //           maxWidth: "600px",
// //           width: "90%",
// //           transition: "transform 0.3s ease, box-shadow 0.3s ease",
// //         }}
// //         onMouseEnter={(e) => {
// //           e.currentTarget.style.transform = "scale(1.02)";
// //           e.currentTarget.style.boxShadow =
// //             "0 12px 30px rgba(255, 105, 180, 0.35)";
// //         }}
// //         onMouseLeave={(e) => {
// //           e.currentTarget.style.transform = "scale(1)";
// //           e.currentTarget.style.boxShadow =
// //             "0 10px 25px rgba(255, 105, 180, 0.25)";
// //         }}
// //       >
// //         <h1
// //           style={{
// //             fontSize: "2.8rem",
// //             color: "#7e1951", // deep rose pink
// //             marginBottom: "20px",
// //             fontWeight: "700",
// //             letterSpacing: "1px",
// //           }}
// //         >
// //           Welcome to Planify 📋
// //         </h1>

// //         <p
// //           style={{
// //             fontSize: "1.2rem",
// //             color: "#4a4a4a", // soft dark gray for better contrast
// //             lineHeight: "1.7",
// //             marginBottom: "35px",
// //           }}
// //         >
// //           Small steps every day lead to big results. Start your task now and
// //           stay consistent!
// //         </p>

// //         <button
// //           style={{
// //             backgroundColor: "#f8bbd0", // rose pink button
// //             color: "#000",
// //             border: "none",
// //             padding: "12px 28px",
// //             fontSize: "1.1rem",
// //             fontWeight: "600",
// //             borderRadius: "10px",
// //             cursor: "pointer",
// //             transition: "all 0.3s ease",
// //           }}
// //           onMouseEnter={(e) => {
// //             e.currentTarget.style.backgroundColor = "#ec9cb9"; // darker on hover
// //             e.currentTarget.style.transform = "scale(1.05)";
// //           }}
// //           onMouseLeave={(e) => {
// //             e.currentTarget.style.backgroundColor = "#f8bbd0";
// //             e.currentTarget.style.transform = "scale(1)";
// //           }}
// //         >
// //           Start Your Tasks
// //         </button>
// //       </div>
// //     </section>
// //   );
// // }

// "use client";

// export default function HomePage() {
//   return (
//     <section
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",
//         padding: "40px 20px",
//         textAlign: "center",
//         background: "linear-gradient(135deg, #cb144bff 0%, #ecb0deff 50%, #fad0c4 100%)", // beautiful gradient
//         color: "#fff", // white text
//         transition: "all 0.5s ease",
//       }}
//     >
//       <h1
//         style={{
//           fontSize: "3rem",
//           fontWeight: "700",
//           letterSpacing: "1px",
//           marginBottom: "20px",
//           textShadow: "2px 2px 8px rgba(0,0,0,0.2)",
//         }}
//       >
//         Welcome to Planify 📋
//       </h1>

//       <p
//         style={{
//           fontSize: "1.3rem",
//           lineHeight: "1.7",
//           marginBottom: "35px",
//           maxWidth: "600px",
//           textShadow: "1px 1px 6px rgba(0,0,0,0.15)",
//         }}
//       >
//         Small steps every day lead to big results. Start your task now and
//         stay consistent!
//       </p>

//       <button
//         style={{
//           background: "linear-gradient(90deg, #eae4e5ff, #ff7eb3)", // gradient button
//           color: "#fff",
//           border: "none",
//           padding: "14px 32px",
//           fontSize: "1.1rem",
//           fontWeight: "600",
//           borderRadius: "12px",
//           cursor: "pointer",
//           transition: "all 0.3s ease",
//           boxShadow: "0 6px 20px rgba(255, 105, 180, 0.4)",
//         }}
//         onMouseEnter={(e) => {
//           e.currentTarget.style.transform = "scale(1.05)";
//           e.currentTarget.style.boxShadow = "0 8px 25px rgba(255, 105, 180, 0.5)";
//         }}
//         onMouseLeave={(e) => {
//           e.currentTarget.style.transform = "scale(1)";
//           e.currentTarget.style.boxShadow = "0 6px 20px rgba(255, 105, 180, 0.4)";
//         }}
//       >
//         Start Your Tasks
//       </button>
//     </section>
//   );
// }













"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter(); // get the router

  const goToTodo = () => {
    router.push("/todo"); // navigate to the /todo page
  };

  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        padding: "40px 20px",
        textAlign: "center",
        background: "linear-gradient(135deg, #cb144bff 0%, #ecb0deff 50%, #fad0c4 100%)",
        color: "#fff",
        transition: "all 0.5s ease",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "700",
          letterSpacing: "1px",
          marginBottom: "20px",
          textShadow: "2px 2px 8px rgba(0,0,0,0.2)",
        }}
      >
        Welcome to Planify 📋
      </h1>

      <p
        style={{
          fontSize: "1.3rem",
          lineHeight: "1.7",
          marginBottom: "35px",
          maxWidth: "600px",
          textShadow: "1px 1px 6px rgba(0,0,0,0.15)",
        }}
      >
        Small steps every day lead to big results. Start your task now and stay consistent!
      </p>

      <button
        onClick={goToTodo} // ✅ navigate on click
        style={{
          background: "linear-gradient(90deg, #eae4e5ff, #ff7eb3)",
          color: "#fff",
          border: "none",
          padding: "14px 32px",
          fontSize: "1.1rem",
          fontWeight: "600",
          borderRadius: "12px",
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0 6px 20px rgba(255, 105, 180, 0.4)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 8px 25px rgba(255, 105, 180, 0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(255, 105, 180, 0.4)";
        }}
      >
        Start Your Tasks
      </button>
    </section>
  );
}
