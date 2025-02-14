import React, {useState} from 'react'
import '../../Style/Projects.css'
import {projects} from '../../Data/projects'
import NavBar2 from '../NavBar2'


const UniProjects = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(project => project.type === filter);

  return (
    <>
    <NavBar2/>
      <div className="projects-container">
        <h2>Mis Proyectos Universitarios</h2>

        {/* Filtros */}
        <div className="filters">
          {["All", "Full-Stack", "Front-End", "Back-End"].map(category => (
            <button 
              key={category} 
              onClick={() => setFilter(category)}
              className={filter === category ? "active" : ""}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card">
              <h5>{project.title}</h5>
              <p className='Paragraph'>{project.description}</p>
              <p className='Paragraph2'><strong>Tecnologías:</strong> {project.stack.join(", ")}</p>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <button className="github-btn">Ver en GitHub</button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default UniProjects