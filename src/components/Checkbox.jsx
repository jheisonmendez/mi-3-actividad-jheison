import React from 'react';

function Checkbox({ data, onChange }) {
  const { id, description, done } = data;

  function handleChange() {
    onChange({ ...data, done: !done });
  }

  return (
    <li>
      <span className="task-info">
        <input
          type="checkbox"
          checked={done}
          onChange={handleChange}
        />
        <span className={done ? 'done' : ''}>
          {description}
        </span>
      </span>
    </li>
  );
}

export default Checkbox;
