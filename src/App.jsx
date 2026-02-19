// import { useState, useEffect } from "react";
// import "./App.css";

// function App() {
//   const [task, setTask] = useState("");

//   // ✅ Load from localStorage immediately when state initializes
//   const [todos, setTodos] = useState(() => {
//     const saved = localStorage.getItem("todos");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // ✅ Save to localStorage whenever todos change
//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   const addTask = () => {
//     if (task.trim() === "") return;

//     const newTodo = {
//       id: Date.now(),
//       text: task,
//     };

//     setTodos([...todos, newTodo]);
//     setTask("");
//   };

//   const deleteTask = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id));
//   };

//   return (
//     <div className="container">
//       <h1>Todo List</h1>

//       <div className="input-section">
//         <input
//           type="text"
//           placeholder="Enter task"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//         />
//         <button onClick={addTask}>Add</button>
//       </div>

//       <table>
//         <thead>
//           <tr>
//             <th>S.No</th>
//             <th>Task</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {todos.length === 0 ? (
//             <tr>
//               <td colSpan="3">No Tasks Available</td>
//             </tr>
//           ) : (
//             todos.map((todo, index) => (
//               <tr key={todo.id}>
//                 <td>{index + 1}</td>
//                 <td>{todo.text}</td>
//                 <td>
//                   <button
//                     className="delete-btn"
//                     onClick={() => deleteTask(todo.id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default App;

// import React, { useState, useEffect, useRef } from 'react';
// import './App.css';

// function App() {
//   const [tasks, setTasks] = useState([]);
//   const [inputValue, setInputValue] = useState('');
//   const editRef = useRef(null);

//   // Load from localStorage on mount
//   useEffect(() => {
//     const saved = localStorage.getItem('tasks');
//     if (saved) {
//       setTasks(JSON.parse(saved));
//     }
//   }, []);

//   // Save to localStorage whenever tasks change
//   useEffect(() => {
//     localStorage.setItem('tasks', JSON.stringify(tasks));
//   }, [tasks]);

//   const addTask = () => {
//     if (inputValue.trim()) {
//       setTasks([...tasks, { id: Date.now(), text: inputValue.trim(), completed: false }]);
//       setInputValue('');
//     }
//   };

//   const toggleComplete = (id) => {
//     setTasks(tasks.map(task => 
//       task.id === id ? { ...task, completed: !task.completed } : task
//     ));
//   };

//   const deleteTask = (id) => {
//     setTasks(tasks.filter(task => task.id !== id));
//   };

//   const updateTask = (id, newText) => {
//     if (newText.trim()) {
//       setTasks(tasks.map(task => 
//         task.id === id ? { ...task, text: newText.trim() } : task
//       ));
//     } else {
//       //deleteTask(id);
//     }
//   };

//   const handleKeyDown = (e, id) => {
//     if (e.key === 'Enter') {
//       updateTask(id, e.target.textContent);
//       e.target.blur();
//     }
//   };

//   return (
//     <div className="app">
//       <h1>To-Do List</h1>
//       <div className="input-section">
//         <input
//           type="text"
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//           onKeyDown={(e) => e.key === 'Enter' && addTask()}
//           placeholder="Add a new task..."
//           className="task-input"
//         />
//         <button onClick={addTask} className="add-btn">Add</button>
//       </div>
//       <ul className="task-list">
//         {tasks.map(task => (
//           <li key={task.id} className={task.completed ? 'completed' : ''}>
//             <span
//               contentEditable
//               suppressContentEditableWarning
//               onBlur={(e) => updateTask(task.id, e.target.textContent)}
//               onKeyDown={(e) => handleKeyDown(e, task.id)}
//               ref={editRef}
//             >
//               {task.text}
//             </span>
//             <div className="actions">
//               <button onClick={() => toggleComplete(task.id)}>
//                 {task.completed ? 'Undo' : 'Complete'}
//               </button>
//               <button onClick={() => deleteTask(task.id)} className="delete-btn">
//                 Delete
//               </button>
//             </div> 
//           </li>
//         ))}
//       </ul> 
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Load from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    const savedDeleted = localStorage.getItem("deletedTasks");

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedDeleted) setDeletedTasks(JSON.parse(savedDeleted));
  }, []);

  // Save active tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save deleted tasks
  useEffect(() => {
    localStorage.setItem("deletedTasks", JSON.stringify(deletedTasks));
  }, [deletedTasks]);

  const addTask = () => {
    if (inputValue.trim()) {
      setTasks([
        ...tasks,
        { id: Date.now(), text: inputValue.trim(), completed: false }
      ]);
      setInputValue("");
    }
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // ✅ Move to deleted history instead of removing permanently
  const deleteTask = (id) => {
    const taskToDelete = tasks.find((task) => task.id === id);

    setTasks(tasks.filter((task) => task.id !== id));
    setDeletedTasks([...deletedTasks, taskToDelete]);
  };

  const restoreTask = (id) => {
    const taskToRestore = deletedTasks.find((task) => task.id === id);

    setDeletedTasks(deletedTasks.filter((task) => task.id !== id));
    setTasks([...tasks, taskToRestore]);
  };

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <div className="input-section">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a new task..."
          className="task-input"
        />
        <button onClick={addTask} className="add-btn">
          Add
        </button>
      </div>

      {/* Active Tasks */}
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <span>{task.text}</span>
            <div className="actions">
              <button onClick={() => toggleComplete(task.id)}>
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Deleted History Section */}
      <h2>🗑 Deleted History</h2>
      <ul className="deleted-list">
        {deletedTasks.length === 0 && <p>No deleted tasks</p>}

        {deletedTasks.map((task) => (
          <li key={task.id}>
            <span>{task.text}</span>
            <button onClick={() => restoreTask(task.id)}>
              Restore
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
