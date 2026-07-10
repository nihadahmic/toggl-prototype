import './PinnedTasks.css';
import { PINNED_TASKS } from '../mockData';
import { toISODate, fromISODate, formatRangeLabel } from '../dateUtils';
import {
  IconChevronLeft,
  IconCollapse,
  IconPlay,
  IconStop,
  IconCheck,
  IconExternalLink,
  IconMoreHorizontal,
  IconClose,
  IconTag,
} from './Icons';

const formatTaskDateRange = (task) =>
  task.start === task.end
    ? formatRangeLabel([fromISODate(task.start)])
    : formatRangeLabel([fromISODate(task.start), fromISODate(task.end)]);

const spanDays = (task) =>
  (fromISODate(task.end) - fromISODate(task.start)) / 86400000;

function PinnedTasks({
  dates,
  collapsed,
  onToggleCollapsed,
  completedTaskIds,
  onToggleComplete,
  openPopoverId,
  onTogglePopover,
  onClosePopover,
  runningTaskId,
  onStartTimer,
  onStopTimer,
}) {
  const isoDates = dates.map(toISODate);
  const minISO = isoDates[0];
  const maxISO = isoDates[isoDates.length - 1];

  const visibleTasks = PINNED_TASKS.filter(
    (t) => t.end >= minISO && t.start <= maxISO
  );

  if (visibleTasks.length === 0) return null;

  const sortedTasks = [...visibleTasks].sort((a, b) =>
    dates.length === 1 ? spanDays(a) - spanDays(b) : spanDays(b) - spanDays(a)
  );

  if (collapsed) {
    return (
      <div className="pinned-tasks pinned-tasks--collapsed">
        <button className="pinned-tasks__collapse-toggle" onClick={onToggleCollapsed}>
          <IconCollapse />
        </button>
        <button className="pinned-tasks__summary" onClick={onToggleCollapsed}>
          {visibleTasks.length} task{visibleTasks.length === 1 ? '' : 's'}
        </button>
      </div>
    );
  }

  const gridTemplateColumns = `var(--calendar-gutter-width) repeat(${dates.length}, 1fr)`;

  return (
    <div className="pinned-tasks">
      {openPopoverId && (
        <div className="pinned-tasks__backdrop" onClick={onClosePopover} />
      )}
      {sortedTasks.map((task, rowIndex) => {
        const startIdx = isoDates.findIndex((d) => d >= task.start && d <= task.end);
        let endIdx = startIdx;
        for (let i = startIdx; i < isoDates.length; i += 1) {
          if (isoDates[i] >= task.start && isoDates[i] <= task.end) endIdx = i;
        }
        const isCompleted = completedTaskIds.has(task.id);
        const isRunning = runningTaskId === task.id;
        const isPopoverOpen = openPopoverId === task.id;
        const spanCount = endIdx - startIdx + 1;
        const isNarrow = dates.length > 1 && spanCount <= 2;

        return (
          <div
            className={`pinned-tasks__row${isNarrow ? ' pinned-tasks__row--narrow' : ''}`}
            key={task.id}
            style={{ gridTemplateColumns }}
          >
            <div className="pinned-tasks__gutter-cell">
              {rowIndex === 0 && (
                <button
                  className="pinned-tasks__collapse-toggle"
                  onClick={onToggleCollapsed}
                >
                  <IconCollapse />
                </button>
              )}
            </div>
            <div
              className={`pinned-tasks__bar pinned-tasks__bar--${task.color}${
                isRunning ? ' pinned-tasks__bar--running' : ''
              }${isCompleted ? ' pinned-tasks__bar--completed' : ''}`}
              style={{ gridColumn: `${startIdx + 2} / ${endIdx + 3}` }}
              onClick={() => onTogglePopover(task.id)}
            >
              <button
                className="pinned-tasks__chevron"
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePopover(task.id);
                }}
              >
                <IconChevronLeft width={13} height={13} />
              </button>
              <button
                className="pinned-tasks__checkbox"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleComplete(task.id);
                }}
                aria-label="Toggle complete"
              >
                {isCompleted && <IconCheck />}
              </button>
              <span className="pinned-tasks__text">
                <span className="pinned-tasks__title">{task.title}</span>
                <span className="pinned-tasks__sep"> · </span>
                <span className="pinned-tasks__meta">{task.project}</span>
                <span className="pinned-tasks__sep"> · </span>
                <span className="pinned-tasks__meta">{task.client}</span>
              </span>
              <button
                className="pinned-tasks__play"
                onClick={(e) => {
                  e.stopPropagation();
                  isRunning ? onStopTimer() : onStartTimer(task.id);
                }}
                aria-label={isRunning ? 'Stop timer' : 'Start timer'}
              >
                {isRunning ? <IconStop /> : <IconPlay width={12} height={12} />}
              </button>

              {isPopoverOpen && (
                <div className="pinned-tasks__popover" onClick={(e) => e.stopPropagation()}>
                  <div className="pinned-tasks__popover-header">
                    <button
                      className="pinned-tasks__checkbox pinned-tasks__checkbox--popover"
                      onClick={() => onToggleComplete(task.id)}
                    >
                      {isCompleted && <IconCheck />}
                    </button>
                    <span className="pinned-tasks__popover-title">{task.title}</span>
                    <IconExternalLink className="pinned-tasks__popover-icon" />
                    <IconMoreHorizontal className="pinned-tasks__popover-icon" />
                    <button
                      className="pinned-tasks__popover-icon pinned-tasks__popover-close"
                      onClick={onClosePopover}
                    >
                      <IconClose />
                    </button>
                  </div>
                  <div className="pinned-tasks__popover-row">
                    <span
                      className="pinned-tasks__popover-dot"
                      style={{ background: `var(--color-${task.color})` }}
                    />
                    <span>
                      {task.project} · {task.client}
                    </span>
                  </div>
                  {task.tag && (
                    <div className="pinned-tasks__popover-row">
                      <IconTag className="pinned-tasks__popover-row-icon" />
                      <span className="pinned-tasks__popover-tag">{task.tag}</span>
                    </div>
                  )}
                  <div className="pinned-tasks__popover-row">
                    <span className="pinned-tasks__popover-date">
                      {formatTaskDateRange(task)}
                    </span>
                  </div>
                  <div className="pinned-tasks__popover-footer">
                    <button
                      className="pinned-tasks__save-button"
                      onClick={onClosePopover}
                    >
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PinnedTasks;
