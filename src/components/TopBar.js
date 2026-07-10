import { useState } from 'react';
import './TopBar.css';
import { IconCalendar, IconPlay, IconStop, IconDollar } from './Icons';

function TopBar({ running, elapsedLabel, runningTask, onToggleGeneric }) {
  const [draft, setDraft] = useState('');
  const description = runningTask
    ? `${runningTask.title} · ${runningTask.project} · ${runningTask.client}`
    : running
    ? '(no description)'
    : draft;

  return (
    <header className="topbar">
      <IconCalendar className="topbar__entry-icon" />
      <input
        className="topbar__input"
        type="text"
        placeholder="What are you working on?"
        value={description}
        onChange={running ? undefined : (e) => setDraft(e.target.value)}
        readOnly={running}
      />

      <div className="topbar__actions">
        <button className="topbar__pill-button" disabled={running}>
          <span className="topbar__pill-symbol">@</span> Task
        </button>
        <button className="topbar__pill-button" disabled={running}>
          <span className="topbar__pill-symbol">+</span> Project
        </button>
        <button className="topbar__pill-button" disabled={running}>
          <span className="topbar__pill-symbol">#</span> Tags
        </button>
        <button className="topbar__icon-button">
          <IconDollar width={16} height={16} />
        </button>
        <div className="topbar__timer">{running ? elapsedLabel : '0:00:00'}</div>
        <button
          className={`topbar__play-button${running ? ' topbar__play-button--running' : ''}`}
          onClick={onToggleGeneric}
        >
          {running ? <IconStop /> : <IconPlay />}
        </button>
      </div>
    </header>
  );
}

export default TopBar;
