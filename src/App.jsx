import React, { useState, useEffect } from "react";
import "./App.css";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [taskName, setTaskName] = useState("");
  const [status, setStatus] = useState("Pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (!taskName) return;
    const newTask = { name: taskName, status };
    setTasks([...tasks, newTask]);
    setTaskName("");
    setStatus("Pending");
    setShowPopup(false);
  };

  // Filter and search tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "All" || task.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-container">
      <div className="app-content">
        {/* Header */}
        <div className="header">
          <h1>Task Manager</h1>
          <p>Organize your tasks efficiently</p>
        </div>

        {/* Add Button */}
        <div className="add-button-container">
          <button
            className="add-button"
            onClick={() => setShowPopup(true)}
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Task
          </button>
        </div>

        {/* Search and Filter */}
        {tasks.length > 0 && (
          <div className="search-filter-container">
            <div className="search-container">
              <div className="search-input-wrapper">
                <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="filter-container">
              <button
                className={`filter-button ${filterStatus === "All" ? "active" : ""}`}
                onClick={() => setFilterStatus("All")}
              >
                All
              </button>
              <button
                className={`filter-button ${filterStatus === "Pending" ? "active" : ""}`}
                onClick={() => setFilterStatus("Pending")}
              >
                Pending
              </button>
              <button
                className={`filter-button ${filterStatus === "Complete" ? "active" : ""}`}
                onClick={() => setFilterStatus("Complete")}
              >
                Complete
              </button>
            </div>
          </div>
        )}

        {/* Popup Modal */}
        {showPopup && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-body">
                <div className="modal-header">
                  <h2 className="modal-title">Add New Task</h2>
                  <button
                    className="modal-close-button"
                    onClick={() => setShowPopup(false)}
                  >
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <div className="form-container">
                  <div className="form-group">
                    <label className="form-label">Task Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter task name..."
                      value={taskName}
                      onChange={(e) => setTaskName(e.target.value)}
                      autoFocus
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Complete">Complete</option>
                    </select>
                  </div>
                </div>

                <div className="modal-buttons">
                  <button
                    className="modal-button-cancel"
                    onClick={() => setShowPopup(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="modal-button-add"
                    onClick={handleAddTask}
                  >
                    Add Task
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Task List */}
        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3>No tasks yet</h3>
              <p>Add your first task to get started!</p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3>No tasks found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <>
              <div className="task-list-header">
                <h2 className="task-list-title">Your Tasks</h2>
                <span className="task-count">
                  {filteredTasks.length} of {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
                </span>
              </div>
              
              <div className="tasks-container">
                {filteredTasks.map((task, idx) => (
                  <div
                    key={idx}
                    className="task-item"
                  >
                    <div className="task-content">
                      <div className="task-info">
                        <div className={`task-status-indicator ${task.status.toLowerCase()}`}></div>
                        <span className={`task-name ${task.status.toLowerCase()}`}>
                          {task.name}
                        </span>
                      </div>
                      
                      <span className={`task-status-badge ${task.status.toLowerCase()}`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
