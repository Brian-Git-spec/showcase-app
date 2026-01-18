import { useState } from "react";

function AddProject({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (!title || !description) return;
    onAdd({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <div className="box">
      <h2>Add Project</h2>

      <label>Title</label>
      <input value={title} onChange={e => setTitle(e.target.value)} />

      <label>Description</label>
      <textarea value={description} onChange={e => setDescription(e.target.value)} />

      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default AddProject;
