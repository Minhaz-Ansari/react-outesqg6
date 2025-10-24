import React, { useState, useEffect } from 'react';
import ControlledTaskForm from './components/ControlledTaskForm';
import UncontrolledQuickAdd from './components/UncontrolledQuickAdd';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import FormModeSwitcher from './components/FormModeSwitcher';
import BulkEditForm from './components/BulkEditForm';
import './style.css';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [mode, setMode] = useState('detailed');
  const [selectedTasks, setSelectedTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    document.title = `Tasks (${tasks.length})`;
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks([...tasks, task]);

  const updateTasks = (updated) => setTasks(updated);

  return (
    <div className="container">
      <h1>Task Management Dashboard</h1>

      <FormModeSwitcher mode={mode} setMode={setMode} />

      {mode === 'detailed' && <ControlledTaskForm addTask={addTask} />}
      {mode === 'quick' && <UncontrolledQuickAdd addTask={addTask} />}
      {mode === 'bulkEdit' && (
        <BulkEditForm
          selectedTasks={selectedTasks}
          tasks={tasks}
          setTasks={setTasks}
        />
      )}

      <TaskStats tasks={tasks} />

      <TaskList
        tasks={tasks}
        setSelectedTasks={setSelectedTasks}
        mode={mode}
      />
    </div>
  );
};

export default App;
