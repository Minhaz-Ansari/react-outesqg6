import React, { useEffect, useState } from 'react';

const TaskItem = ({ task, onSelect, showCheckbox }) => {
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    const checkNew = () => {
      const age = Date.now() - new Date(task.createdAt).getTime();
      setIsNew(age < 5 * 60000);
    };

    checkNew();
    const interval = setInterval(checkNew, 60000);

    return () => clearInterval(interval);
  }, [task.createdAt]);

  return (
    <div className="task-item">
      {showCheckbox && (
        <input
          type="checkbox"
          onChange={(e) => onSelect(task.id, e.target.checked)}
        />
      )}
      <strong>{task.title}</strong> {isNew && <span className="badge">New!</span>}
      <p>{task.description}</p>
      <p>Priority: {task.priority}</p>
      <p>Category: {task.category}</p>
      <p>Due: {task.dueDate || 'N/A'}</p>
      <p>Tags: {task.tags.join(', ')}</p>
      <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
      {task.fileAttachment && <p>File: {task.fileAttachment}</p>}
    </div>
  );
};

export default TaskItem;
