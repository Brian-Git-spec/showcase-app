import ProjectItem from "./ProjectItem";

function ProjectList({ projects }) {
  return (
    <div className="box">
      {projects.map((p, i) => (
        <ProjectItem key={i} project={p} />
      ))}
    </div>
  );
}

export default ProjectList;
