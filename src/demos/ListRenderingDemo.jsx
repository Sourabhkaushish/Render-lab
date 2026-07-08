import { useId, useState } from 'react';
import { useRenderTracker } from '../hooks/useRenderTracker.js';
import RenderBadge from '../components/RenderBadge.jsx';

let idCounter = 0;
function makeId() {
  idCounter += 1;
  return `task-${idCounter}`;
}

const STARTER_TASKS = [
  { id: makeId(), text: 'Learn about keys in lists', done: true },
  { id: makeId(), text: 'Render a list with .map()', done: true },
  { id: makeId(), text: 'Filter completed tasks', done: false },
];

export default function ListRenderingDemo() {
  const renderCount = useRenderTracker('ListDemo');
  const [tasks, setTasks] = useState(STARTER_TASKS);
  const [draft, setDraft] = useState('');
  const [hideDone, setHideDone] = useState(false);
  const inputId = useId();

  function addTask(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: makeId(), text, done: false }]);
    setDraft('');
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const visibleTasks = hideDone ? tasks.filter((t) => !t.done) : tasks;
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="panel">
      <div className="panel-title-row">
        <h4>Task list</h4>
        <RenderBadge count={renderCount} />
      </div>

      <form className="add-row" onSubmit={addTask}>
        <label htmlFor={inputId} className="sr-only">
          New task
        </label>
        <input
          id={inputId}
          type="text"
          placeholder="Add a task and press Enter…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <button className="btn primary" type="submit">
          Add
        </button>
      </form>

      <ul className="task-list">
        {visibleTasks.map((task) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span>{task.text}</span>
            </label>
            <button
              className="icon-btn"
              onClick={() => removeTask(task.id)}
              aria-label={`Remove "${task.text}"`}
            >
              ✕
            </button>
          </li>
        ))}
        {visibleTasks.length === 0 && <li className="empty-row">Nothing to show here.</li>}
      </ul>

      <div className="list-footer">
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={hideDone}
            onChange={(e) => setHideDone(e.target.checked)}
          />
          Hide completed
        </label>
        <span className="mono muted">
          {doneCount}/{tasks.length} done
        </span>
      </div>
    </div>
  );
}
