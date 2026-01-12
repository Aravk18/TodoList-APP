import { useState, useEffect } from "react";



function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });



  const [input, setInput] = useState("");


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([
      ...todos,
      { text: input, completed: false }
    ]);

    setInput("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleTodo = (index) => {
    const updatedTodos = todos.map((todo, i) =>
      i === index
        ? { ...todo, completed: !todo.completed }
        : todo
    );
    setTodos(updatedTodos);
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600">

      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          📝 Todo App
        </h1>

        {/* Input Section */}


        <form
          onSubmit={(e) => {
            e.preventDefault();
            addTodo();
          }}
          className="flex gap-2 mb-5"
        >

          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>

        </form>


        <ul className="space-y-3">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(index)}
                  className="w-5 h-5 accent-indigo-600 cursor-pointer"
                />

                {/* Todo text */}
                <span
                  className={`text-gray-700 ${todo.completed ? "line-through text-gray-400" : ""
                    }`}
                >
                  {todo.text}
                </span>
              </div>

              {/* Delete button */}
              <button
                onClick={() => deleteTodo(index)}
                className="text-red-500 hover:text-red-700 text-lg font-bold px-2"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>



        {todos.length === 0 && (
          <p className="text-center text-gray-400 mt-4">
            No tasks yet. Add one ☝️
          </p>
        )}

      </div>
    </div>
  );
}

export default App;
