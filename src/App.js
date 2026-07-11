import { useEffect, useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import DateNav from './components/DateNav';
import PinnedTasks from './components/PinnedTasks';
import Calendar from './components/Calendar';
import TimesheetPanel from './components/TimesheetPanel';
import {
  PINNED_TASKS,
  INITIAL_DAY_ENTRIES,
  AI_SUGGESTIONS,
  DEMO_DATE,
} from './mockData';
import {
  getViewDates,
  formatRangeLabel,
  shiftAnchor,
  snapAnchorForView,
  formatElapsedTime,
  formatDurationShort,
  toISODate,
  fromISODate,
} from './dateUtils';

const LOGGED_KINDS = ['incomplete', 'confirmed'];
const PLANNED_KINDS = ['planned', 'calendar'];
const RECORDED_KINDS = ['activity-draft'];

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

  const [dayEntries, setDayEntries] = useState(INITIAL_DAY_ENTRIES);
  const [suggestions, setSuggestions] = useState(AI_SUGGESTIONS);
  const [timesheetPanelOpen, setTimesheetPanelOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!runningTaskId) return undefined;
    const interval = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [runningTaskId]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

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

  // Generate timesheet: user-triggered AI review flow (mock data only)
  const approveSuggestion = (id) => {
    const suggestion = suggestions.find((s) => s.id === id);
    if (!suggestion) return;

    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'approved' } : s))
    );

    setDayEntries((prev) => {
      const dayList = prev[DEMO_DATE] || [];
      const updated = dayList.map((entry) =>
        entry.id === suggestion.entryId
          ? {
              ...entry,
              kind: 'confirmed',
              title: suggestion.ai.description,
              project: suggestion.ai.project,
              task: suggestion.ai.task,
              billable: suggestion.ai.billable,
              color: 'salmon',
            }
          : entry
      );
      return { ...prev, [DEMO_DATE]: updated };
    });
  };

  const discardSuggestion = (id) => {
    const suggestion = suggestions.find((s) => s.id === id);

    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: 'discarded' } : s))
    );

    // Activity drafts only exist on the calendar as an AI proposal — if
    // discarded, there's no underlying real entry to fall back to, so the
    // draft block is removed. Logged/calendar/planned entries represent
    // real user data and stay visible in their pre-review state.
    if (suggestion?.kind === 'activity' && suggestion.entryId) {
      setDayEntries((prev) => ({
        ...prev,
        [DEMO_DATE]: (prev[DEMO_DATE] || []).filter((e) => e.id !== suggestion.entryId),
      }));
    }
  };

  const adjustSuggestionField = (id, field, value) => {
    setSuggestions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ai: { ...s.ai, [field]: value } } : s))
    );
  };

  // Keep the timesheet tools visible across Day/3 Days/5 Days/Week as long
  // as the demo date is somewhere in the visible range — no multi-day
  // generation logic, just don't hide the entry point when switching views.
  const isDemoDayVisible = visibleDates.some((d) => toISODate(d) === DEMO_DATE);
  const demoDateLabel = fromISODate(DEMO_DATE).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const demoDateShort = fromISODate(DEMO_DATE).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const handleAllConfirmed = (count) => {
    setToast(`${count} ${count === 1 ? 'entry' : 'entries'} added to ${demoDateShort}`);
  };

  const demoEntries = dayEntries[DEMO_DATE] || [];
  const sumMinutes = (kinds) =>
    demoEntries
      .filter((e) => kinds.includes(e.kind))
      .reduce((total, e) => total + Math.round((e.endHour - e.startHour) * 60), 0);
  const loggedLabel = formatDurationShort(sumMinutes(LOGGED_KINDS)) || '0m';
  const plannedLabel = formatDurationShort(sumMinutes(PLANNED_KINDS)) || '0m';
  const recordedLabel = formatDurationShort(sumMinutes(RECORDED_KINDS)) || '0m';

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
          showTimesheetTools={isDemoDayVisible}
          loggedLabel={loggedLabel}
          plannedLabel={plannedLabel}
          recordedLabel={recordedLabel}
          onOpenTimesheet={() => setTimesheetPanelOpen(true)}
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
        <Calendar dates={visibleDates} today={TODAY} eventsByDate={dayEntries} />
      </div>
      <TimesheetPanel
        open={timesheetPanelOpen}
        onClose={() => setTimesheetPanelOpen(false)}
        suggestions={suggestions}
        dateLabel={demoDateLabel}
        onApprove={approveSuggestion}
        onDiscard={discardSuggestion}
        onAdjustField={adjustSuggestionField}
        onAllConfirmed={handleAllConfirmed}
      />
      {toast && <div className="app__toast">{toast}</div>}
    </div>
  );
}

export default App;
