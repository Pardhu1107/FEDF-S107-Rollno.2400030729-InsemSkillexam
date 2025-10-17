import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = () => {
    if (task.trim() === "") return; // prevent empty input
    setTasks([...tasks, task]);
    setTask("");
  };

  // Remove task by index
  const removeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={styles.container}>
      <h2>✅ To-Do List</h2>

      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={addTask} style={styles.addButton}>Add</button>
      </div>

      <ul style={styles.list}>
        {tasks.map((t, index) => (
          <li key={index} style={styles.listItem}>
            {t}
            <button onClick={() => removeTask(index)} style={styles.removeButton}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Simple inline styling
const styles = {
  container: {
    width: "300px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Arial",
  },
  inputContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "10px",
  },
  input: {
    width: "70%",
    padding: "5px",
    fontSize: "14px",
  },
  addButton: {
    marginLeft: "5px",
    padding: "5px 10px",
    cursor: "pointer",
  },
  list: {
    listStyleType: "none",
    padding: 0,
  },
  listItem: {
    background: "#f0f0f0",
    padding: "8px",
    margin: "5px 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: "5px",
  },
  removeButton: {
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "3px",
    cursor: "pointer",
  },
};

export default TodoApp;
