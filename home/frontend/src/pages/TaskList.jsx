import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, updateTask, deleteTask, addTask } from "../features/tasks/tasksSlice";
import AddTask from "./AddTask";

export default function TaskList() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.tasks);

  const [triggerMsg, setTriggerMsg] = useState(""); // message for actions

  useEffect(() => { dispatch(fetchTasks()); }, [dispatch]);

  const showTrigger = (msg) => {
    setTriggerMsg(msg);
    setTimeout(() => setTriggerMsg(""), 1500); // hide after 1.5s
  };

  const handleAdd = (title) => {
    dispatch(addTask(title));
    showTrigger(`Task "${title}" added ✅`);
    setTimeout(() => {
      window.location.reload(); 
    }, 500);
  };

  const handleToggle = (task) => {
    dispatch(updateTask({ 
      id: task.id, 
      status: task.status === "Pending" ? "Completed" : "Pending" 
    }));
    showTrigger(`Task "${task.title}" status toggled ⚡`);
    setTimeout(() => {
      window.location.reload(); 
    }, 500);
  };

  const handleDelete = (id, title) => {
    dispatch(deleteTask(id));
    showTrigger(`Task "${title}" deleted ❌`);
    setTimeout(() => {
      window.location.reload(); 
    }, 500);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">My Tasks</h2>

      <AddTask onAdd={handleAdd} />

      {/* Trigger message */}
      {triggerMsg && (
        <div className="text-center bg-gray-100 text-gray-800 p-2 rounded mb-3 shadow">
          {triggerMsg}
        </div>
      )}

      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {!loading && list.length === 0 && <p className="text-center text-gray-500">No tasks found</p>}

      <ul className="space-y-3">
        {list.map((t) => (
          <li 
            key={t.id} 
            className="flex justify-between items-center bg-gray-50 p-3 rounded-lg shadow-sm hover:bg-gray-100 transition"
          >
            <div>
              <p className="font-medium text-gray-800">{t.title}</p>
              <span className={`text-sm font-semibold ${t.status === "Completed" ? "text-green-600" : "text-yellow-500"}`}>
                {t.status}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleToggle(t)}
                className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition"
              >
                Toggle
              </button>
              <button
                onClick={() => handleDelete(t.id, t.title)}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
