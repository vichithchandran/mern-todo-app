import { useState, useEffect } from "react";
import axios from "axios";
import { Trash2, CheckCircle } from "lucide-react";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/api/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title) return;
    await axios.post("http://localhost:5000/api/todos", { title });
    setTitle("");
    fetchTodos();
  };


  const toggleDone = async (id, currentCompleted) => {
    await axios.put(`http://localhost:5000/api/todos/${id}`, {
      completed: !currentCompleted,
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/${id}`);
    fetchTodos();
  };

  const activeTodos = todos.filter((t) => !t.completed);
  const doneTodos = todos.filter((t) => t.completed);

  return (
    <div className="flex justify-center mt-12">
      <div className="bg-white shadow-md rounded-lg w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-center mb-4">
          MERN Todo App
        </h2>

        {/* Input */}
        <form onSubmit={addTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter todo"
            className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm"
          >
            Add
          </button>
        </form>

        {/* Active Todos */}
        <h3 className="text-lg font-semibold mb-2">Tasks</h3>
        {activeTodos.length === 0 && (
          <p className="text-sm text-gray-500">No task assigned.</p>
        )}
        <ul className="space-y-2">
          {activeTodos.map((todo) => (
            <li
              key={todo._id}
              className="flex items-center justify-between pb-2"
            >
              <span>{todo.title}</span>
              <div className="flex items-center gap-3">
                {/* ✅ Mark as Done */}
                <button
                  className="text-green-600 hover:text-green-800"
                  onClick={() => toggleDone(todo._id, todo.completed)}
                >
                  <CheckCircle className="w-5 h-5" />
                </button>
                <button
                  className="text-gray-500 hover:text-red-600"
                  onClick={() => deleteTodo(todo._id)}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <hr className="my-4" />

        {/* Done List */}
        <h3 className="text-lg font-semibold mb-2 text-center">Done List</h3>
        {doneTodos.length === 0 && (
          <p className="text-sm text-gray-500 text-center">No completed tasks yet.</p>
        )}
        <ul className="space-y-3">
          {doneTodos.map((todo) => (
            <li
              key={todo._id}
              className="flex items-center justify-between  pb-2"
            >
              {/* Left side: title + Completed */}
              <div className="flex items-center gap-3">
                <span className="line-through text-gray-500 text-sm">{todo.title}</span>
                <span className="flex items-center text-green-600 font-medium text-sm">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Completed
                </span>
              </div>

              {/* Right side: delete button */}
              <button
                className="text-gray-500 hover:text-red-600"
                onClick={() => deleteTodo(todo._id)}
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </li>
          ))}
        </ul>



      </div>
    </div>
  );
}

export default App;
