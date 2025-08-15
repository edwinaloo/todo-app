import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    const now = new Date();
    const newTask = {
      text: task,
      completed: false,
      createdAt: now.toLocaleString(),
      timestamp: now.getTime()
    };
    setTasks([...tasks, newTask].sort((a, b) => b.timestamp - a.timestamp));
    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const filteredTasks = tasks
    .filter(t => {
      if (filter === "completed") return t.completed;
      if (filter === "notCompleted") return !t.completed;
      return true; // "all"
    })
    .filter(t => t.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h1>My To-Do App</h1>

      <div>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks..."
        style={{
          padding: "8px",
          width: "100%",
          marginTop: "10px",
          marginBottom: "10px"
        }}
      />

      <div style={{ marginTop: "10px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{ background: filter === "all" ? "#4CAF50" : "gray", color: "white", marginRight: "5px" }}
        >
          All
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{ background: filter === "completed" ? "#4CAF50" : "gray", color: "white", marginRight: "5px" }}
        >
          Completed
        </button>
        <button
          onClick={() => setFilter("notCompleted")}
          style={{ background: filter === "notCompleted" ? "#4CAF50" : "gray", color: "white" }}
        >
          Not Completed
        </button>
      </div>

      <div style={{ marginTop: "10px" }}>
        <strong>Total:</strong> {tasks.length} |{" "}
        <strong>Completed:</strong> {tasks.filter(t => t.completed).length}
      </div>

      <ul style={{ marginTop: "20px" }}>
        {filteredTasks.map((t, index) => (
          <li
            key={index}
            style={{
              textDecoration: t.completed ? "line-through" : "none",
              color: t.completed ? "gray" : "black",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start"
            }}
            onClick={() => toggleTask(index)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <span>{t.text}</span>
              <button
                style={{ background: "red", marginLeft: "10px" }}
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(index);
                }}
              >
                ❌
              </button>
            </div>
            <small style={{ color: "gray" }}>Added: {t.createdAt}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
