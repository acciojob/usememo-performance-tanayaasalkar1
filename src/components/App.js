
import React, { useState, useMemo } from "react";
import "./App.css"
 const todos = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  title: `Todo ${index + 1}`,
  completed: index < 25
}));
function App() {
  const [activeTab, setActiveTab] = useState("All");
  const [theme, setTheme] = useState("light");

  function slowCalculation() {
  console.time("Filtering Time");

  // Artificially perform heavy calculations
  for (let i = 0; i < 100000000; i++) {
    Math.sqrt(i);
  }

  console.timeEnd("Filtering Time");
}

const filteredTodos = useMemo(() => {
  slowCalculation()
  if (activeTab === "All") {
    return todos;
  }

  if (activeTab === "Active") {
    return todos.filter((todo) => !todo.completed);
  }

  if (activeTab === "Completed") {
    return todos.filter((todo) => todo.completed);
  }

}, [activeTab]);

  return (
    <div className={`app ${theme}`}>
    
      <h1>My Todo App</h1>
       
      <div className="filters">
        <button onClick={() => setActiveTab("All")}>
          All
        </button>

        <button onClick={() => setActiveTab("Active")}>
          Active
        </button>

        <button onClick={() => setActiveTab("Completed")}>
          Completed
        </button>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light"? "Dark":"Light"}
        </button>
      </div>
      <br/>
     <ol className="todo-list">
  {filteredTodos.map((todo) => (
    <li className="todo" key={todo.id}>
      <span>{todo.title}</span>
      <span>{todo.completed ? "Completed" : "Active"}</span>
    </li>
  ))}
</ol>
     
    </div>
  );
}

export default App;
