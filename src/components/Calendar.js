import { useEffect, useRef } from 'react';
import './Calendar.css';
import {
  IconClock,
  IconDollar,
  IconVideoCamera,
  IconChecklist,
  IconFolder,
  IconCheckCircle,
  IconActivity,
} from './Icons';
import { toISODate, isSameDay, formatWeekdayShort, formatDurationShort } from '../dateUtils';

const DAY_START_HOUR = 1; // 1 AM
const DAY_END_HOUR = 23; // 11 PM (last labeled row)
const WORK_START_HOUR = 9; // 9 AM
const WORK_END_HOUR = 17; // 5 PM
const HOUR_HEIGHT = 68;

const HOURS = Array.from(
  { length: DAY_END_HOUR - DAY_START_HOUR + 1 },
  (_, i) => DAY_START_HOUR + i
);

const formatHour = (hour) => {
  const period = hour >= 12 ? 'PM' : 'AM';
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display}:00 ${period}`;
};

const hourToTop = (hour, minute = 0) =>
  (hour - DAY_START_HOUR + minute / 60) * HOUR_HEIGHT;

const formatClockTime = (hour) => {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const display = h % 12 === 0 ? 12 : h % 12;
  return `${display}:${String(m).padStart(2, '0')}`;
};

const formatTimeRange = (startHour, endHour) =>
  `${formatClockTime(startHour)}–${formatClockTime(endHour)}`;

const APP_INITIALS = {
  'VS Code': 'VS',
  GitHub: 'GH',
  Chrome: 'CH',
  Slack: 'SL',
  Terminal: 'TM',
};

function AppIcon({ name }) {
  return (
    <span className="calendar__event-app-icon" title={name}>
      {APP_INITIALS[name] || name.slice(0, 2).toUpperCase()}
    </span>
  );
}

function CalendarEvent({ event }) {
  const style = {
    top: hourToTop(event.startHour),
    height: HOUR_HEIGHT * (event.endHour - event.startHour),
  };

  if (event.kind === 'incomplete') {
    const className = event.project
      ? 'calendar__event calendar__event--incomplete calendar__event--incomplete-salmon'
      : 'calendar__event calendar__event--incomplete';
    return (
      <div className={className} style={style}>
        <div className="calendar__event-title">{event.title}</div>
        {event.project ? (
          <div className="calendar__event-badge">
            <IconFolder width={12} height={12} /> {event.project}
            {event.task && ` · ${event.task}`}
          </div>
        ) : (
          <>
            <div className="calendar__event-badge">
              <IconFolder width={12} height={12} /> Add project
            </div>
            <div className="calendar__event-badge">
              <IconChecklist width={12} height={12} /> Add task
            </div>
          </>
        )}
        <div className="calendar__event-footer">
          <span className="calendar__event-duration">
            <IconCheckCircle width={12} height={12} /> {event.durationLabel} logged
          </span>
          <span className="calendar__event-note">
            {event.billable ? 'Billable' : 'Not billable'}
          </span>
        </div>
      </div>
    );
  }

  if (event.kind === 'calendar') {
    return (
      <div className="calendar__event calendar__event--calendar" style={style}>
        <IconVideoCamera className="calendar__event-icon" />
        <span className="calendar__event-label">{event.title}</span>
        <span className="calendar__event-inline-duration">
          <IconChecklist width={10} height={10} /> {event.durationLabel} planned
        </span>
      </div>
    );
  }

  if (event.kind === 'activity-draft') {
    return (
      <div className="calendar__event calendar__event--activity-draft" style={style}>
        <div className="calendar__event-app-row">
          {event.apps.map((app) => (
            <AppIcon name={app} key={app} />
          ))}
        </div>
        <div className="calendar__event-signal-line">
          <span className="calendar__event-title">
            <IconActivity width={11} height={11} /> {event.durationLabel} recorded
          </span>
        </div>
        <div className="calendar__event-helper">
          Generate timesheet to turn this into logged time
        </div>
      </div>
    );
  }

  if (event.kind === 'planned') {
    return (
      <div className="calendar__event calendar__event--planned" style={style}>
        <div className="calendar__event-title">{event.title}</div>
        <div className="calendar__event-badge">
          <IconFolder width={12} height={12} /> Add project
        </div>
        <div className="calendar__event-badge">
          <IconChecklist width={12} height={12} /> Add task
        </div>
        <div className="calendar__event-footer">
          <span className="calendar__event-duration">
            <IconChecklist width={12} height={12} /> {event.durationLabel} planned
          </span>
        </div>
      </div>
    );
  }

  // confirmed: a normal logged time entry
  return (
    <div className="calendar__event calendar__event--confirmed" style={style}>
      <div className="calendar__event-title">{event.title}</div>
      <div className="calendar__event-meta">
        {event.project}
        {event.task && ` · ${event.task}`}
      </div>
      <div className="calendar__event-footer">
        <span className="calendar__event-duration">
          <IconClock width={12} height={12} />
          {formatTimeRange(event.startHour, event.endHour)} · {event.durationLabel}
        </span>
        {event.billable && (
          <IconDollar width={13} height={13} className="calendar__event-dollar" />
        )}
      </div>
    </div>
  );
}

function Calendar({ dates, today, eventsByDate }) {
  const scrollRef = useRef(null);
  const singleDay = dates.length === 1;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = hourToTop(8);
    }
  }, []);

  return (
    <div className="calendar-wrapper">
      <div
        className={`calendar-headers${singleDay ? ' calendar-headers--single' : ''}`}
        style={{ gridTemplateColumns: `var(--calendar-gutter-width) repeat(${dates.length}, 1fr)` }}
      >
        <div className="calendar-headers__zoom">
          <button className="calendar-headers__zoom-button">−</button>
          <button className="calendar-headers__zoom-button">+</button>
        </div>
        {dates.map((date) => {
          const iso = toISODate(date);
          const isToday = isSameDay(date, today);
          const totalMinutes = (eventsByDate[iso] || []).reduce(
            (sum, e) => sum + (e.endHour - e.startHour) * 60,
            0
          );
          const durationLabel = formatDurationShort(Math.round(totalMinutes));
          return (
            <div className="calendar-headers__day" key={iso}>
              <span className="calendar-headers__weekday">{formatWeekdayShort(date)}</span>
              <span
                className={`calendar-headers__num${isToday ? ' calendar-headers__num--today' : ''}`}
              >
                {date.getDate()}
              </span>
              {!singleDay && durationLabel && (
                <span className="calendar-headers__duration">{durationLabel}</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="calendar" ref={scrollRef}>
        <div className="calendar__gutter">
          {HOURS.map((hour) => (
            <div className="calendar__hour-label" key={hour} style={{ height: HOUR_HEIGHT }}>
              <span>{formatHour(hour)}</span>
            </div>
          ))}
        </div>

        <div
          className="calendar__columns"
          style={{ gridTemplateColumns: `repeat(${dates.length}, 1fr)` }}
        >
          {dates.map((date) => {
            const iso = toISODate(date);
            const events = eventsByDate[iso] || [];
            return (
              <div className="calendar__column" key={iso}>
                {HOURS.map((hour) => {
                  const isWorkingHour = hour >= WORK_START_HOUR && hour < WORK_END_HOUR;
                  return (
                    <div
                      className={`calendar__hour-row ${
                        isWorkingHour ? 'calendar__hour-row--work' : 'calendar__hour-row--off'
                      }`}
                      key={hour}
                      style={{ height: HOUR_HEIGHT }}
                    />
                  );
                })}

                {events.map((event) => (
                  <CalendarEvent event={event} key={event.id} />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Calendar;
