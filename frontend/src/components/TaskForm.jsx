import { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex mb-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 p-2 border rounded-l-lg"
        placeholder="Add a task..."
      />
      <button type="submit" className="bg-green-500 text-black  px-4 rounded-r-lg">
        Add
      </button>
    </form>
  );
}

export default TaskForm;
