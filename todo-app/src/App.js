import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import AddTodo from './components/AddTodo';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import Stats from './components/Stats';
import EmptyState from './components/EmptyState';
import './App.css';

const FILTERS = ['all', 'active', 'completed'];
const PRIORITIES = ['low', 'medium', 'high'];

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos-v2');
      return saved ? JSON.parse(saved) : sampleTodos();
    } catch {
      return sampleTodos();
    }
  });

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('created');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('todos-v2', JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text, priority = 'medium', category = 'Personal') => {
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
      priority,
      category,
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    setTodos(prev => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => prev.map(t =>
      t.id === id
        ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
        : t
    ));
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const editTodo = useCallback((id, newText) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed));
  }, []);

  const reorderTodos = useCallback((fromIndex, toIndex, filteredIds) => {
    setTodos(prev => {
      const newTodos = [...prev];
      const fromId = filteredIds[fromIndex];
      const toId = filteredIds[toIndex];
      const fromRealIndex = newTodos.findIndex(t => t.id === fromId);
      const toRealIndex = newTodos.findIndex(t => t.id === toId);
      const [removed] = newTodos.splice(fromRealIndex, 1);
      newTodos.splice(toRealIndex, 0, removed);
      return newTodos;
    });
  }, []);

  const filtered = todos.filter(todo => {
    const matchesFilter =
      filter === 'all' ? true :
      filter === 'active' ? !todo.completed :
      todo.completed;
    const matchesSearch = todo.text.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'priority') {
      const order = { high: 0, medium: 1, low: 2 };
      return order[a.priority] - order[b.priority];
    }
    if (sortBy === 'alpha') return a.text.localeCompare(b.text);
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
    high: todos.filter(t => t.priority === 'high' && !t.completed).length,
  };

  return (
    <div className={`app ${mounted ? 'mounted' : ''}`}>
      <div className="app-container">
        <Header />
        <Stats stats={stats} />
        <AddTodo onAdd={addTodo} />
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onClearCompleted={clearCompleted}
          completedCount={stats.completed}
        />
        {sorted.length === 0 ? (
          <EmptyState filter={filter} search={search} />
        ) : (
          <TodoList
            todos={sorted}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
            onReorder={reorderTodos}
          />
        )}
        <footer className="footer">
          <span className="footer-text">Built with ♥ using React</span>
          <span className="footer-mono">{todos.length} tasks total</span>
        </footer>
      </div>
    </div>
  );
}

function sampleTodos() {
  return [
    { id: '1', text: 'Design the new landing page', completed: false, priority: 'high', category: 'Work', createdAt: new Date(Date.now() - 86400000).toISOString(), completedAt: null },
    { id: '2', text: 'Review pull requests', completed: true, priority: 'medium', category: 'Work', createdAt: new Date(Date.now() - 172800000).toISOString(), completedAt: new Date().toISOString() },
    { id: '3', text: 'Go for a morning run 🏃', completed: false, priority: 'medium', category: 'Health', createdAt: new Date(Date.now() - 3600000).toISOString(), completedAt: null },
    { id: '4', text: 'Read "Atomic Habits" chapter 5', completed: false, priority: 'low', category: 'Personal', createdAt: new Date(Date.now() - 7200000).toISOString(), completedAt: null },
    { id: '5', text: 'Set up CI/CD pipeline', completed: false, priority: 'high', category: 'Work', createdAt: new Date().toISOString(), completedAt: null },
  ];
}

export default App;
