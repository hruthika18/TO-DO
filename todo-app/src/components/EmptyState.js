import React from 'react';
import './EmptyState.css';

function EmptyState({ filter, search }) {
  if (search) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3 className="empty-title">No results found</h3>
        <p className="empty-sub">No tasks match "<strong>{search}</strong>"</p>
      </div>
    );
  }

  if (filter === 'completed') {
    return (
      <div className="empty-state">
        <div className="empty-icon">🏆</div>
        <h3 className="empty-title">Nothing completed yet</h3>
        <p className="empty-sub">Finish some tasks to see them here</p>
      </div>
    );
  }

  if (filter === 'active') {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎉</div>
        <h3 className="empty-title">All tasks complete!</h3>
        <p className="empty-sub">You're all caught up. Add more tasks above.</p>
      </div>
    );
  }

  return (
    <div className="empty-state">
      <div className="empty-icon">✨</div>
      <h3 className="empty-title">Start your list</h3>
      <p className="empty-sub">Add your first task above to get started</p>
    </div>
  );
}

export default EmptyState;
