import { useState } from 'react';
import './DateNav.css';
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronDown,
  IconCalendar,
  IconSplitView,
  IconListView,
  IconGridView,
  IconSettings,
  IconSidebarToggle,
  IconCheckCircle,
  IconChecklist,
  IconActivity,
  IconSparkle,
} from './Icons';

const VIEW_OPTIONS = [
  { id: 'day', label: 'Day' },
  { id: '3days', label: '3 Days' },
  { id: '5days', label: '5 Days' },
  { id: 'week', label: 'Week' },
];

function DateNav({
  rangeLabel,
  viewMode,
  onSetViewMode,
  onPrev,
  onNext,
  onToday,
  showTimesheetTools,
  loggedLabel,
  plannedLabel,
  recordedLabel,
  onOpenTimesheet,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const currentViewLabel = VIEW_OPTIONS.find((v) => v.id === viewMode)?.label || 'Day';

  return (
    <div className="datenav">
      <div className="datenav__left">
        <button className="datenav__icon-button" onClick={onPrev} aria-label="Previous">
          <IconChevronLeft />
        </button>
        <div className="datenav__date">
          <IconCalendar width={15} height={15} />
          <span>{rangeLabel}</span>
        </div>
        <button className="datenav__icon-button" onClick={onNext} aria-label="Next">
          <IconChevronRight />
        </button>
        <button className="datenav__today-button" onClick={onToday}>
          Today
        </button>
      </div>

      <div className="datenav__right">
        {showTimesheetTools && (
          <div className="datenav__timesheet-group">
            <span className="datenav__activity-status">
              <IconCheckCircle width={13} height={13} />
              {loggedLabel} logged
            </span>
            <span className="datenav__activity-status">
              <IconChecklist width={13} height={13} />
              {plannedLabel} planned
            </span>
            <span className="datenav__activity-status">
              <IconActivity width={13} height={13} />
              {recordedLabel} recorded
            </span>
            <button className="datenav__generate-button" onClick={onOpenTimesheet}>
              <IconSparkle />
              Generate timesheet
            </button>
          </div>
        )}
        <div className="datenav__dropdown-wrap">
          <button
            className="datenav__day-dropdown"
            onClick={() => setDropdownOpen((v) => !v)}
          >
            {currentViewLabel} <IconChevronDown />
          </button>
          {dropdownOpen && (
            <>
              <div
                className="datenav__dropdown-backdrop"
                onClick={() => setDropdownOpen(false)}
              />
              <div className="datenav__dropdown-menu">
                {VIEW_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    className={`datenav__dropdown-item${
                      option.id === viewMode ? ' datenav__dropdown-item--active' : ''
                    }`}
                    onClick={() => {
                      onSetViewMode(option.id);
                      setDropdownOpen(false);
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="datenav__view-toggles">
          <button className="datenav__icon-button datenav__icon-button--active">
            <IconCalendar />
          </button>
          <button className="datenav__icon-button">
            <IconSplitView />
          </button>
          <button className="datenav__icon-button">
            <IconListView />
          </button>
          <button className="datenav__icon-button">
            <IconGridView />
          </button>
        </div>
        <button className="datenav__icon-button">
          <IconSettings />
        </button>
        <button className="datenav__icon-button">
          <IconSidebarToggle />
        </button>
      </div>
    </div>
  );
}

export default DateNav;
