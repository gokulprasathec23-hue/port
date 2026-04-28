function ProjectCard({ title, desc, tech }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow h-100">

        <div className="card-body">
          <h5>{title}</h5>
          <p>{desc}</p>
          <p><b>{tech}</b></p>

          <a href="#" className="btn btn-dark">GitHub</a>
        </div>

      </div>
    </div>
  );
}

export default ProjectCard;