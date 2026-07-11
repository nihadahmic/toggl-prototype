import { useEffect, useState } from 'react';
import './TimesheetPanel.css';
import SuggestionCard from './SuggestionCard';
import { IconSparkle, IconClose } from './Icons';

const LOADING_DELAY_MS = 650;

function TimesheetPanel({
  open,
  onClose,
  suggestions,
  dateLabel,
  onApprove,
  onDiscard,
  onAdjustField,
  onAllConfirmed,
}) {
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [loading, setLoading] = useState(true);
  const [inlineFeedback, setInlineFeedback] = useState(null);
  const [prevOpen, setPrevOpen] = useState(open);

  // Force the loader back on the instant the panel opens, before the
  // browser paints — avoids a one-frame flash of the finished list.
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setLoading(true);
      setSelectedIds(new Set());
      setInlineFeedback(null);
    }
  }

  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => setLoading(false), LOADING_DELAY_MS);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!inlineFeedback) return undefined;
    const timer = setTimeout(() => setInlineFeedback(null), 3000);
    return () => clearTimeout(timer);
  }, [inlineFeedback]);

  if (!open) return null;

  const pending = suggestions.filter((s) => s.status === 'pending');

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allSelected = pending.length > 0 && pending.every((s) => selectedIds.has(s.id));

  const toggleSelectAll = () => {
    setSelectedIds(allSelected ? new Set() : new Set(pending.map((s) => s.id)));
  };

  const selectedCount = pending.filter((s) => selectedIds.has(s.id)).length;

  const handleBulkConfirm = () => {
    const targets = selectedCount > 0 ? pending.filter((s) => selectedIds.has(s.id)) : pending;
    const confirmedCount = targets.length;
    const remaining = pending.length - confirmedCount;

    targets.forEach((s) => onApprove(s.id));
    setSelectedIds(new Set());

    if (remaining <= 0) {
      onAllConfirmed(confirmedCount);
      onClose();
    } else {
      setInlineFeedback(
        `${confirmedCount} ${confirmedCount === 1 ? 'entry' : 'entries'} confirmed, ${remaining} remaining`
      );
    }
  };

  return (
    <>
      <div className="timesheet-panel__backdrop" onClick={onClose} />
      <div className="timesheet-panel" role="dialog" aria-modal="true">
        <div className="timesheet-panel__header">
          <div className="timesheet-panel__heading">
            <IconSparkle className="timesheet-panel__heading-icon" />
            <div>
              <div className="timesheet-panel__title">Generate timesheet</div>
              <div className="timesheet-panel__subtitle">
                Edit these drafts inline, then confirm the ones that look right.
              </div>
            </div>
          </div>
          <button className="timesheet-panel__close" onClick={onClose} aria-label="Close">
            <IconClose />
          </button>
        </div>

        <div className="timesheet-panel__body">
          {loading ? (
            <div className="timesheet-panel__loading">
              <IconSparkle className="timesheet-panel__loading-icon" />
              <span>Generating draft timesheet…</span>
            </div>
          ) : pending.length === 0 ? (
            <div className="timesheet-panel__empty">All entries reviewed.</div>
          ) : (
            <>
              <div className="timesheet-panel__bulk-bar">
                <div className="timesheet-panel__bulk-left">
                  <label className="timesheet-panel__select-all">
                    <input type="checkbox" checked={allSelected} onChange={toggleSelectAll} />
                    Select all
                  </label>
                  <span className="timesheet-panel__bulk-count">
                    {selectedCount > 0
                      ? `${selectedCount} selected`
                      : `${pending.length} to review`}
                  </span>
                </div>
                <div className="timesheet-panel__bulk-actions">
                  <button className="timesheet-panel__edit-button">Edit</button>
                  <button className="timesheet-panel__bulk-confirm" onClick={handleBulkConfirm}>
                    {selectedCount > 0
                      ? `Confirm selected (${selectedCount})`
                      : 'Confirm all reviewed'}
                  </button>
                </div>
              </div>

              {inlineFeedback && (
                <div className="timesheet-panel__feedback">{inlineFeedback}</div>
              )}

              <div className="timesheet-panel__day-header">{dateLabel}</div>
              <div className="timesheet-panel__list">
                {pending.map((s) => (
                  <SuggestionCard
                    suggestion={s}
                    key={s.id}
                    selected={selectedIds.has(s.id)}
                    onToggleSelect={toggleSelect}
                    onDiscard={onDiscard}
                    onAdjustField={onAdjustField}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default TimesheetPanel;
