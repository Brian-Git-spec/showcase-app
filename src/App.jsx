import { useState } from "react";
import AddProject from "./components/AddProject";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    { title: "Project Name", description: "Description of the project" },
  ]);

  const [search, setSearch] = useState("");

  const addProject = project => {
    setProjects([...projects, project]);
  };

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">Personal Project Showcase App</h1>

      <AddProject onAdd={addProject} />

      <div className="box">
        <SearchBar search={search} setSearch={setSearch} />
        <ProjectList projects={filtered} />
      </div>
    </div>
  );
}

export default App;
