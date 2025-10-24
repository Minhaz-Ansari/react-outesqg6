import React, { useRef } from 'react';

const UncontrolledQuickAdd = ({ addTask }) => {
  const inputRef = useRef();
  const fileRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const title = inputRef.current.value.trim();
    const file = fileRef.current.files[0];

    if (title.length < 3) {
      alert('Title must be at least 3 characters');
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      description: '',
      priority: 'Medium',
      dueDate: '',
      category: 'Personal',
      tags: [],
      createdAt: new Date().toISOString(),
      fileAttachment: file ? file.name : null,
    };

    addTask(newTask);

    inputRef.current.value = '';
    fileRef.current.value = null;
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Quick Add Task</h2>

      <input ref={inputRef} placeholder="Quick Task Title" />
      <input ref={fileRef} type="file" />
      <button type="submit">Add</button>
    </form>
  );
};

export default UncontrolledQuickAdd;
