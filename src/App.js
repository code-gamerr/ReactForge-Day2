import Navbar from "./components/Navbar";
import ProjectCard from "./components/ProjectCard";
function App(){
  const projects =[
    {
      title: "Ai ChatBot",
      description: "Ai Powered chatbot using OpenAPI"
    },
    {
      title: "Portfolio Website",
      description: "Personal developer portfolio website"

    },
    {
      title: "Weather App",
      description: "Live weather app using public API"
    }
  ];
  return(
    <div style={{
      backgroundColor: "#000", minHeight: "#100vh"}}>
        <Navbar/>
        <div style={{
          padding: "20px"
        }}>
          {projects.map((projects, index)=> (
          <ProjectCard
          key={index}
        title ={projects.title}
      description ={projects.description}
    />
    ))}

        </div>
      </div>
  );
}
export default App;