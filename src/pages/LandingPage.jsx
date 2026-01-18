import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";
import SearchBar from "../components/SearchBar";
import data from "../data/projects";

const LandingPage = () => {
  const [projects, setProjects] = useState(data);
  const [query, setQuery] = useState("");

  const addProject = project => setProjects([...projects, project]);

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Creative Agency Portfolio</h1>
      <SearchBar query={query} setQuery={setQuery} />
      <ProjectForm addProject={addProject} />
      <div className="grid">
        {filtered.map((p,i) => <ProjectCard key={i} project={p} />)}
      </div>
    </div>
  );
};

export default LandingPage;
