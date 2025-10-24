import React from 'react';

const FormModeSwitcher = ({ mode, setMode }) => {
  return (
    <div className="form-mode-switcher">
      <button onClick={() => setMode('detailed')}>Detailed Form</button>
      <button onClick={() => setMode('quick')}>Quick Add</button>
      <button onClick={() => setMode('bulkEdit')}>Bulk Edit</button>

      <p>
        {mode === 'detailed' &&
          'Use when you need full control, validation, and draft saving.'}
        {mode === 'quick' && 'Use for fast entry of simple tasks.'}
        {mode === 'bulkEdit' &&
          'Edit multiple tasks using a controlled form – best for consistent updates.'}
      </p>
    </div>
  );
};

export default FormModeSwitcher;
