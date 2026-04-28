import ProjectCard from '../components/ProjectCard';

function Projects() {

  const data = [
    { title: "MERN CRUD App", desc: "Full CRUD using MERN", tech: "MongoDB, React, Node" },
    { title: "Login System", desc: "Auth system using MongoDB", tech: "Node, Express" },
    { title: "Student System", desc: "Java + SQL project", tech: "Java, MySQL" },
    { title: "SQL Project", desc: "Advanced queries & joins", tech: "SQL" },
    { title: "Digital Clock", desc: "PCB design project", tech: "Electronics" },
  ];

  return (
    <div className="container mt-5 pt-5">
      <h2>Projects</h2>

      <div className="row mt-4">
        {data.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </div>
  );
}

export default Projects;