function Navbar() {
  return (
    <div style={{
      padding: "20px 15px",
      backgroundColor: "#e7c8ea",
      color: "black",
      textAlign: "center",
      boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
    }}>
      <h1 style={{
        margin: 0,
        fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
        fontWeight: "700"
      }}>
        ReactForge Dashboard
      </h1>
      <p style={{
        margin: "8px 0 0 0",
        fontSize: "clamp(0.875rem, 2vw, 1rem)",
        opacity: 0.8
      }}>
        Day 2 Project - Component-Based Architecture
      </p>
    </div>
  )
}

export default Navbar
