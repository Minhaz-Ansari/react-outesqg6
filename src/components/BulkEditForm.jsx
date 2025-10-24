import React, { useState } from 'react';

const BulkEditForm = ({ selectedTasks, tasks, setTasks }) => {
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Work');

  const handleBulkEdit = () => {
    const updated = tasks.map((task) =>
      selectedTasks.includes(task.id)
        ? { ...task, priority, category }
        : task
    );
    setTasks(updated);
  };

  return (
    <div>
      <h2>Bulk Edit ({selectedTasks.length} selected)</h2>
      <div>
        <label>Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          {['Low', 'Medium', 'High', 'Urgent'].map((level) => (
            <option key={level}>{level}</option>
          ))}
        </select>
      </div>
      <div>
        <label>Category</label>
        {['Work', 'Personal', 'Shopping', 'Health'].map((cat) => (
          <label key={cat}>
            <input
              type="radio"
              value={cat}
              name="category"
              checked={category === cat}
              onChange={(e) => setCategory(e.target.value)}
            />
            {cat}
          </label>
        ))}
      </div>
      <button onClick={handleBulkEdit}>Apply Changes</button>
    </div>
  );
};

export default BulkEditForm;
