"use client";

function Contact() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: "#0c0d0fff",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px 20px",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          backgroundColor: "#f4eeeeff",
          borderRadius: "12px",
          boxShadow: "0 6px 15px rgba(252, 167, 252, 0.2)",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#eb9cd0ff", marginBottom: "30px" }}>📞 Contact Us</h1>

        <div
          style={{
            backgroundColor: "#dfe4e9ff",
            color: "#333333",
            borderRadius: "10px",
            padding: "25px 20px",
            fontSize: "16px",
            lineHeight: "1.6",
          }}
        >
          <p>
            <strong>Name:</strong> Pooja Muthu Samy
          </p>
          <p>
            <strong>Email:</strong> poojamuthusamy2711@gmail.com
          </p>
          <p>
            <strong>LinkedIn:</strong>{" "}
            <a
              href="https://www.linkedin.com/in/poojamuthu2711"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#0056b3", textDecoration: "underline" }}
            >
              https://www.linkedin.com/in/poojamuthu2711
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
