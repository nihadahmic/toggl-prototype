import { useEffect, useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import DateNav from './components/DateNav';
import PinnedTasks from './components/PinnedTasks';
import Calendar from './components/Calendar';
import { PINNED_TASKS } from './mockData';
import {
  getViewDates,
  formatRangeLabel,
  shiftAnchor,
  snapAnchorForView,
  formatElapsedTime,
} from './dateUtils';

const TODAY = new Date();
const INITIAL_ANCHOR = new Date(2026, 6, 13);

function App() {
  const [anchorDate, setAnchorDate] = useState(INITIAL_ANCHOR);
  const [viewMode, setViewMode] = useState('day');
  const [pinnedCollapsed, setPinnedCollapsed] = useState(false);
  const [completedTaskIds, setCompletedTaskIds] = useState(() => new Set());
  const [openPopoverId, setOpenPopoverId] = useState(null);
  const [runningTaskId, setRunningTaskId] = useState(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!runningTaskId) return undefined;
    const interval = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [runningTaskId]);

  const visibleDates = getViewDates(anchorDate, viewMode);
  const rangeLabel = formatRangeLabel(visibleDates);
  const runningTask = PINNED_TASKS.find((t) => t.id === runningTaskId) || null;

  const goPrev = () => setAnchorDate((d) => shiftAnchor(d, viewMode, -1));
  const goNext = () => setAnchorDate((d) => shiftAnchor(d, viewMode, 1));
  const goToday = () => setAnchorDate(snapAnchorForView(TODAY, viewMode));

  const handleSetViewMode = (mode) => {
    setViewMode(mode);
    setAnchorDate((d) => snapAnchorForView(d, mode));
  };

  const toggleTaskComplete = (id) => {
    setCompletedTaskIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const togglePopover = (id) => {
    setOpenPopoverId((prev) => (prev === id ? null : id));
  };

  const closePopover = () => setOpenPopoverId(null);

  const startTimer = (id) => {
    setRunningTaskId(id);
    setElapsedSeconds(0);
    setOpenPopoverId(null);
  };

  const stopTimer = () => {
    setRunningTaskId(null);
    setElapsedSeconds(0);
  };

  const toggleGenericTimer = () => {
    if (runningTaskId) stopTimer();
    else startTimer('generic');
  };

  return (
    <div className="app">
      <Sidebar runningLabel={runningTaskId ? formatElapsedTime(elapsedSeconds) : null} />
      <div className="app__main">
        <TopBar
          running={Boolean(runningTaskId)}
          elapsedLabel={formatElapsedTime(elapsedSeconds)}
          runningTask={runningTask}
          onToggleGeneric={toggleGenericTimer}
        />
        <DateNav
          rangeLabel={rangeLabel}
          viewMode={viewMode}
          onSetViewMode={handleSetViewMode}
          onPrev={goPrev}
          onNext={goNext}
          onToday={goToday}
        />
        <PinnedTasks
          dates={visibleDates}
          today={TODAY}
          collapsed={pinnedCollapsed}
          onToggleCollapsed={() => setPinnedCollapsed((v) => !v)}
          completedTaskIds={completedTaskIds}
          onToggleComplete={toggleTaskComplete}
          openPopoverId={openPopoverId}
          onTogglePopover={togglePopover}
          onClosePopover={closePopover}
          runningTaskId={runningTaskId}
          onStartTimer={startTimer}
          onStopTimer={stopTimer}
        />
        <Calendar dates={visibleDates} today={TODAY} />
      </div>
    </div>
  );
}

export default App;
