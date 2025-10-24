import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, setSelectedTasks, mode }) => {
  const handleSelection = (id, checked) => {
    setSelectedTasks((prev) =>
      checked ? [...prev, id] : prev.filter((taskId) => taskId !== id)
    );
  };

  return (
    <div>
      <h2>Task List</h2>
      {tasks.length === 0 && <p>No tasks available.</p>}
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onSelect={handleSelection}
          showCheckbox={mode === 'bulkEdit'}
        />
      ))}
    </div>
  );
};

export default TaskList;
