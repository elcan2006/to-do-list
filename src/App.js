import React, { useState } from "react"; // React kütüphanesi ve useState hook'unu içe aktarıyoruz

function App() {
    // "tasks" bizim yapılacak işler listemiz, setTasks ise bu listeyi güncelleyen fonksiyon
    const [tasks, setTasks] = useState([]);

    // "newTask" inputa yazılan yeni görev, setNewTask ise bunu güncelleyen fonksiyon
    const [newTask, setNewTask] = useState("");

    // Yeni görev ekleme fonksiyonu
    const addTask = () => {
        if (newTask.trim() !== "") { // boşluk bırakılmadığında ekle
            setTasks([...tasks, newTask]); // eski listeyi kopyalayıp yeni görevi ekle
            setNewTask(""); // inputu sıfırla
        }
    };

    // Görev silme fonksiyonu
    const removeTask = (index) => {
        const updatedTasks = tasks.filter((_, i) => i !== index); // seçilen index'i sil
        setTasks(updatedTasks); // yeni listeyi ayarla
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>To Do List</h1>

            {/* Görev yazmak için input */}
            <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)} // yazılanı newTask içine kaydet
                placeholder="Add Task..."
            />

            {/* Görev ekleme butonu */}
            <button onClick={addTask}>Add Task</button>

            {/* Görevlerin listesi */}
            <ul style={{ listStyleType: "none", padding: "0" }}>
                {tasks.map((task, index) => (
                    <li key={index} style={{ marginTop: "10px" }}>
                        {task}
                        {/* Görevi silme butonu */}
                        <button
                            onClick={() => removeTask(index)}
                            style={{ marginLeft: "10px", color: "red" }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
