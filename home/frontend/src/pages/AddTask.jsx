import { useState } from "react";

const AddTask = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [msg, setMsg] = useState("");

  const handleAdd = () => {
  if (title.trim()) {
    onAdd(title);
    setTitle("");
    setTimeout(() => {
      window.location.reload(); 
    }, 500);
  }
};

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
        >
          Add
        </button>
      </div>

      {/* Trigger message */}
      {msg && (
        <div className="mt-2 text-sm text-green-600 font-medium text-center">
          {msg}
        </div>
      )}
    </div>
  );
};

export default AddTask;
