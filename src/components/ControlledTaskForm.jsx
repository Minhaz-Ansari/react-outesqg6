import React, { useState, useEffect } from 'react';

const initialForm = {
  title: '',
  description: '',
  priority: 'Medium',
  dueDate: '',
  category: '',
  tags: [],
};

const ControlledTaskForm = ({ addTask }) => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('draft');
    if (saved) setForm(JSON.parse(saved));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      localStorage.setItem('draft', JSON.stringify(form));
      setDraftSaved(true);
      setTimeout(() => setDraftSaved(false), 1000);
    }, 30000);
    return () => clearInterval(interval);
  }, [form]);

  useEffect(() => {
    validateForm();
  }, [form]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setForm((prev) => ({
        ...prev,
        tags: checked
          ? [...prev.tags, value]
          : prev.tags.filter((tag) => tag !== value),
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    const errs = {};
    if (form.title.trim().length < 3) {
      errs.title = 'Title must be at least 3 characters';
    }
    if (form.description.length > 200) {
      errs.description = 'Description can be max 200 characters';
    }
    if (!form.category) {
      errs.category = 'Category is required';
    }
    if (form.dueDate && new Date(form.dueDate) < new Date()) {
      errs.dueDate = 'Due date cannot be in the past';
    }

    setErrors(errs);
    setIsValid(Object.keys(errs).length === 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    const newTask = {
      ...form,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      fileAttachment: null,
    };

    addTask(newTask);
    setForm(initialForm);
    localStorage.removeItem('draft');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Detailed Task Form</h2>

      <div>
        <label>Title*</label>
        <input name="title" value={form.title} onChange={handleChange} />
        {errors.title && <p className="error">{errors.title}</p>}
      </div>

      <div>
        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
        <small>{form.description.length}/200</small>
        {errors.description && <p className="error">{errors.description}</p>}
      </div>

      <div>
        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          {['Low', 'Medium', 'High', 'Urgent'].map((level) => (
            <option key={level}>{level}</option>
          ))}
        </select>
      </div>

      <div>
        <label>Due Date</label>
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        {errors.dueDate && <p className="error">{errors.dueDate}</p>}
      </div>

      <div>
        <label>Category*</label>
        {['Work', 'Personal', 'Shopping', 'Health'].map((cat) => (
          <label key={cat}>
            <input
              type="radio"
              name="category"
              value={cat}
              checked={form.category === cat}
              onChange={handleChange}
            />
            {cat}
          </label>
        ))}
        {errors.category && <p className="error">{errors.category}</p>}
      </div>

      <div>
        <label>Tags</label>
        {['Important', 'Recurring', 'Quick Task', 'Requires Review'].map((tag) => (
          <label key={tag}>
            <input
              type="checkbox"
              value={tag}
              checked={form.tags.includes(tag)}
              onChange={handleChange}
            />
            {tag}
          </label>
        ))}
      </div>

      <button type="submit" disabled={!isValid}>
        Add Task
      </button>

      {draftSaved && <p>Draft saved!</p>}
    </form>
  );
};

export default ControlledTaskForm;
