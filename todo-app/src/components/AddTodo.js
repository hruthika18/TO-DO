import React, { useState, useRef } from 'react';
import './AddTodo.css';

const PRIORITIES = [
  { value: 'low', label: 'Low', color: '#5a5a80' },
  { value: 'medium', label: 'Med', color: '#ffd166' },
  { value: 'high', label: 'High', color: '#ff4d6d' },
];

const CATEGORIES = ['Personal', 'Work', 'Health', 'Learning', 'Finance', 'Other'];

function AddTodo({ onAdd }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Personal');
  const [expanded, setExpanded] = useState(false);
  const [shake, setShake] = useState(false);
  const inputRef = useRef();

  const handleSubmit = (e) => {
    e?.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      inputRef.current?.focus();
      return;
    }
    onAdd(trimmed, priority, category);
    setText('');
    setPriority('medium');
    setCategory('Personal');
    setExpanded(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === 'Escape') {
      setText('');
      setExpanded(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div className={`add-todo ${expanded ? 'expanded' : ''} ${shake ? 'shake' : ''}`}>
      <div className="add-todo-main">
        <div className="add-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <input
          ref={inputRef}
          className="add-input"
          type="text"
          placeholder="Add a new task... (Enter to save)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
          onKeyDown={handleKeyDown}
          maxLength={200}
        />
        {text && (
          <button className="add-clear" onClick={() => setText('')} title="Clear">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        )}
        <button
          className="add-btn"
          onClick={handleSubmit}
          title="Add task (Enter)"
        >
          <span>Add Task</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {expanded && (
        <div className="add-todo-options">
          <div className="options-group">
            <span className="options-label">Priority</span>
            <div className="priority-pills">
              {PRIORITIES.map(p => (
                <button
                  key={p.value}
                  className={`priority-pill ${priority === p.value ? 'active' : ''}`}
                  style={{ '--p-color': p.color }}
                  onClick={() => setPriority(p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="options-group">
            <span className="options-label">Category</span>
            <div className="category-pills">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  className={`category-pill ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="options-hint">
            <kbd>Enter</kbd> to save · <kbd>Esc</kbd> to cancel
          </div>
        </div>
      )}
    </div>
  );
}

export default AddTodo;
