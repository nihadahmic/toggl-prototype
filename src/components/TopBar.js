import './TopBar.css';
import { IconCalendar, IconPlay, IconDollar } from './Icons';

function TopBar() {
  return (
    <header className="topbar">
      <IconCalendar className="topbar__entry-icon" />
      <input
        className="topbar__input"
        type="text"
        placeholder="What are you working on?"
      />

      <div className="topbar__actions">
        <button className="topbar__pill-button">
          <span className="topbar__pill-symbol">@</span> Task
        </button>
        <button className="topbar__pill-button">
          <span className="topbar__pill-symbol">+</span> Project
        </button>
        <button className="topbar__pill-button">
          <span className="topbar__pill-symbol">#</span> Tags
        </button>
        <button className="topbar__icon-button">
          <IconDollar width={16} height={16} />
        </button>
        <div className="topbar__timer">0:00:00</div>
        <button className="topbar__play-button">
          <IconPlay />
        </button>
      </div>
    </header>
  );
}

export default TopBar;
