import React, { useState, useEffect } from 'react';
import './App.css';

const TodoApp = () => {
  
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  
 
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');

  
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInputValue(''); 
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditValue(task.text);
  };

  const saveEdit = () => {
    setTasks(tasks.map(task => 
      task.id === editId ? { ...task, text: editValue } : task
    ));
    setEditId(null);
    setEditValue('');
  };


  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1>🚀 Advanced Todo</h1>

        <form onSubmit={handleAddTask} className="input-group">
          <input
            type="text"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="btn-add">+</button>
        </form>

        <div className="filter-tabs">
          {['all', 'pending', 'completed'].map((type) => (
            <button
              key={type}
              className={filter === type ? 'active' : ''}
              onClick={() => setFilter(type)}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <ul className="task-list">
          {filteredTasks.length === 0 ? (
            <li className="empty-state">No tasks found.</li>
          ) : (
            filteredTasks.map((task) => (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                
                {/* CONDITIONAL RENDERING: Edit Mode vs View Mode */}
                {editId === task.id ? (
                  <div className="edit-group">
                    <input 
                      type="text" 
                      value={editValue} 
                      autoFocus
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                    />
                    <button onClick={saveEdit} className="btn-save">Save</button>
                  </div>
                ) : (
                  <>
                    <div className="task-content" onClick={() => handleToggleComplete(task.id)}>
                      <span className="checkbox">
                        {task.completed && "✓"}
                      </span>
                      <span className="text">{task.text}</span>
                    </div>

                    <div className="actions">
                      <button onClick={() => startEdit(task)} className="btn-icon edit" title="Edit">
                        ✎
                      </button>
                      <button onClick={() => handleDelete(task.id)} className="btn-icon delete" title="Delete">
                        ×
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))
          )}
        </ul>
        
        <div className="footer-info">
          {tasks.filter(t => !t.completed).length} tasks pending
        </div>
      </div>
    </div>
  );
};

export default TodoApp;