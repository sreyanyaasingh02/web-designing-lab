import { useState } from "react";

function App() {
    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState("");

    function addTask() {
        if (!task.trim()) return;
        setTasks([...tasks, {
            id: Date.now(),
            title: task,
            completed: false
        }]);
        setTask("");
    }

    function deleteTask(id) {
        setTasks(tasks.filter(item => item.id !== id));
    }

    function toggleTask(id) {
        setTasks(tasks.map(item =>
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        ));
    }

    return (
        <div style={{ maxWidth: "550px", margin: "60px auto", padding: "25px", fontFamily: "Arial", background: "white", borderRadius: "12px", boxShadow: "0 4px 15px #ccc" }}>
            <h1 style={{ textAlign: "center" }}>My Task Manager</h1>
            <p style={{ textAlign: "center" }}>Organize your daily tasks</p>

            <div style={{ display: "flex", gap: "10px" }}>
                <input
                    style={{ flex: 1, padding: "12px" }}
                    value={task}
                    onChange={e => setTask(e.target.value)}
                    placeholder="Enter a new task"
                />
                <button onClick={addTask}>Add Task</button>
            </div>

            <ul style={{ padding: 0, listStyle: "none" }}>
                {tasks.map(item => (
                    <li key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px", marginTop: "10px", background: "#f2f4f8" }}>
                        <span
                            onClick={() => toggleTask(item.id)}
                            style={{ cursor: "pointer", textDecoration: item.completed ? "line-through" : "none" }}
                        >
                            {item.title}
                        </span>
                        <button onClick={() => deleteTask(item.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
