import React, { useMemo } from 'react';

const TaskStats = ({ tasks }) => {
  const stats = useMemo(() => {
    const total = tasks.length;
    const priorityCount = {};
    const now = new Date();
    const overdue = tasks.filter(
      (t) => t.dueDate && new Date(t.dueDate) < now
    ).length;

    tasks.forEach((task) => {
      priorityCount[task.priority] = (priorityCount[task.priority] || 0) + 1;
    });

    return { total, priorityCount, overdue };
  }, [tasks]);

  return (
    <div>
      <h2>Task Stats</h2>
      <p>Total Tasks: {stats.total}</p>
      <p>Overdue: {stats.overdue}</p>
      <ul>
        {Object.entries(stats.priorityCount).map(([level, count]) => (
          <li key={level}>
            {level}: {count}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskStats;
