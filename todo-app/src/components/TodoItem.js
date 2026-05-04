import React, { useState, useRef, useEffect } from 'react';
import './TodoItem.css';

const PRIORITY_CONFIG = {
  high: { label: 'High', color: '#ff4d6d', bg: 'rgba(255,77,109,0.12)' },
  medium: { label: 'Med', color: '#ffd166', bg: 'rgba(255,209,102,0.12)' },
  low: { label: 'Low', color: '#5a5a80', bg: 'rgba(90,90,128,0.15)' },
};

function TodoItem({ todo, index, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [visible, setVisible] = useState(false);
  const [removing, setRemoving] = useState(false);
  const editRef = useRef();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), index * 50);
    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (editing) {
      editRef.current?.focus();
      editRef.current?.select();
    }
  }, [editing]);

  const handleEditSave = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }
    setEditing(false);
  };

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') handleEditSave();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditing(false);
    }
  };

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(todo.id), 300);
  };

  const priority = PRIORITY_CONFIG[todo.priority];
  const createdDate = new Date(todo.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric'
  });

  return (
    <div
      className={`todo-item ${visible ? 'visible' : ''} ${removing ? 'removing' : ''} ${todo.completed ? 'completed' : ''}`}
      style={{ '--priority-color': priority.color, '--priority-bg': priority.bg }}
    >
      <div className="todo-priority-bar" />

      <button
        className="todo-check"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        <div className="check-ring">
          {todo.completed && (
            <svg className="check-icon" width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1.5 5l2.5 2.5L8.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </button>

      <div className="todo-content">
        {editing ? (
          <input
            ref={editRef}
            className="todo-edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onBlur={handleEditSave}
            onKeyDown={handleEditKeyDown}
            maxLength={200}
          />
        ) : (
          <span
            className="todo-text"
            onDoubleClick={() => !todo.completed && setEditing(true)}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
        )}

        <div className="todo-meta">
          <span
            className="todo-priority"
            style={{ color: priority.color, background: priority.bg }}
          >
            {priority.label}
          </span>
          <span className="todo-category">{todo.category}</span>
          <span className="todo-date">{createdDate}</span>
          {todo.completed && todo.completedAt && (
            <span className="todo-done-badge">
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path d="M1 4l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              Done
            </span>
          )}
        </div>
      </div>

      <div className="todo-actions">
        {!todo.completed && (
          <button
            className="todo-action edit"
            onClick={() => setEditing(true)}
            title="Edit task"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M9.5 1.5a1.5 1.5 0 012.121 2.121L4.5 10.5l-3 .5.5-3L9.5 1.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <button
          className="todo-action delete"
          onClick={handleDelete}
          title="Delete task"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M1.5 3.5h10M5 3.5V2h3v1.5M5.5 6v4M7.5 6v4M2.5 3.5l.5 7a1 1 0 001 1h5a1 1 0 001-1l.5-7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
