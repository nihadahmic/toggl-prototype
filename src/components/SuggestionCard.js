import { useState } from 'react';
import { IconClock, IconDollar, IconChevronDown } from './Icons';

const formatMinutes = (totalMinutes) => {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};

function SuggestionCard({ suggestion, selected, onToggleSelect, onDiscard, onAdjustField }) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { ai } = suggestion;

  const setField = (field) => (e) => onAdjustField(suggestion.id, field, e.target.value);
  const setTags = (e) =>
    onAdjustField(
      suggestion.id,
      'tags',
      e.target.value
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    );

  return (
    <div className="timesheet-row">
      <input
        type="checkbox"
        className="timesheet-row__checkbox"
        checked={selected}
        onChange={() => onToggleSelect(suggestion.id)}
        aria-label="Select entry"
      />

      <button
        type="button"
        className="timesheet-row__discard"
        onClick={() => onDiscard(suggestion.id)}
      >
        Discard
      </button>

      <div className="timesheet-row__main">
        <textarea
          className="timesheet-row__description"
          value={ai.description || ''}
          onChange={setField('description')}
          placeholder="Add description"
          rows={2}
        />

        <div className="timesheet-row__fields">
          <label className="timesheet-row__field">
            <span className="timesheet-row__field-label">Project</span>
            <input
              className="timesheet-row__field-input timesheet-row__field-input--project"
              type="text"
              value={ai.project || ''}
              onChange={setField('project')}
              placeholder="Add project"
            />
          </label>
          <label className="timesheet-row__field">
            <span className="timesheet-row__field-label">Task</span>
            <input
              className="timesheet-row__field-input"
              type="text"
              value={ai.task || ''}
              onChange={setField('task')}
              placeholder="Add task"
            />
          </label>
          <label className="timesheet-row__field">
            <span className="timesheet-row__field-label">Tags</span>
            <input
              className="timesheet-row__field-input"
              type="text"
              value={ai.tags.join(', ')}
              onChange={setTags}
              placeholder="Add tags"
            />
          </label>
        </div>

        <div className="timesheet-row__footer">
          <span className="timesheet-row__time">
            <IconClock width={12} height={12} />
            <input
              className="timesheet-row__time-input"
              type="text"
              value={ai.startTime}
              onChange={setField('startTime')}
            />
            <span className="timesheet-row__time-sep">–</span>
            <input
              className="timesheet-row__time-input"
              type="text"
              value={ai.endTime}
              onChange={setField('endTime')}
            />
          </span>
          <input
            className="timesheet-row__duration"
            type="text"
            value={ai.durationLabel}
            onChange={setField('durationLabel')}
          />
          <button
            className={`timesheet-row__billable-pill${
              ai.billable ? ' timesheet-row__billable-pill--on' : ''
            }`}
            onClick={() => onAdjustField(suggestion.id, 'billable', !ai.billable)}
          >
            <IconDollar width={12} height={12} />
            {ai.billable ? 'Billable' : 'Non-billable'}
          </button>
        </div>

        {suggestion.activity && (
          <div className="timesheet-row__activity">
            <button
              className="timesheet-row__activity-toggle"
              onClick={() => setDetailsOpen((v) => !v)}
            >
              <IconChevronDown
                className={`timesheet-row__activity-chevron${
                  detailsOpen ? ' timesheet-row__activity-chevron--open' : ''
                }`}
              />
              {detailsOpen ? 'Hide' : 'Show'} activity details
            </button>
            {detailsOpen && (
              <div className="timesheet-row__activity-details">
                {suggestion.activity.apps.map((app) => (
                  <div className="timesheet-row__activity-row" key={app.name}>
                    <span>{app.name}</span>
                    <span>{formatMinutes(app.minutes)}</span>
                  </div>
                ))}
                <div className="timesheet-row__activity-summary">
                  <span>Total time: {formatMinutes(suggestion.activity.totalMinutes)}</span>
                  <span>Active time: {formatMinutes(suggestion.activity.activeMinutes)}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SuggestionCard;
