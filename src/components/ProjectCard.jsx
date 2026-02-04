function ProjectCard(props){
    return (
        <div style={{
            border: "1px solid #333",
            padding: "15px",
            margin: "10px",
            borderRadius:"10px",
            backgroundColor: "#4624af",
            color:"white"
        }}>
            <h3>{props.title}</h3>
            <p>{props.description}</p>
        </div>
    );
}

export default ProjectCard;