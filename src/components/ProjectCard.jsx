function ProjectCard({ title, description }) {
  return (
    <div style={{
      border: "1px solid #333",
      padding: "20px",
      borderRadius: "12px",
      backgroundColor: "#4624af",
      color: "white",
      boxShadow: "0 4px 15px rgba(70, 36, 175, 0.4)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      cursor: "pointer",
      minHeight: "150px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)"
        e.currentTarget.style.boxShadow = "0 8px 25px rgba(70, 36, 175, 0.6)"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)"
        e.currentTarget.style.boxShadow = "0 4px 15px rgba(70, 36, 175, 0.4)"
      }}
    >
      <h3 style={{
        margin: "0 0 12px 0",
        fontSize: "clamp(1.25rem, 3vw, 1.5rem)",
        fontWeight: "600"
      }}>
        {title}
      </h3>
      <p style={{
        margin: 0,
        fontSize: "clamp(0.875rem, 2vw, 1rem)",
        lineHeight: "1.6",
        opacity: 0.9
      }}>
        {description}
      </p>
    </div>
  )
}

export default ProjectCard
