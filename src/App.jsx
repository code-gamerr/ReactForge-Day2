import Navbar from "./components/Navbar"
import ProjectCard from "./components/ProjectCard"

function App() {
  const projects = [
    {
      title: "AI ChatBot",
      description: "AI-powered chatbot using OpenAI API"
    },
    {
      title: "Portfolio Website",
      description: "Personal developer portfolio website"
    },
    {
      title: "Weather App",
      description: "Live weather app using public API"
    }
  ]

  return (
    <div style={{
      backgroundColor: "#000",
      minHeight: "100vh",
      width: "100%"
    }}>
      <Navbar />
      <div style={{
        padding: "20px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          padding: "10px"
        }}>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
