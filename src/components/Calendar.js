import { useEffect, useRef } from 'react';
import './Calendar.css';
import { IconClock, IconDollar, IconVideoCamera } from './Icons';
import { toISODate, isSameDay, formatWeekdayShort } from '../dateUtils';
import { EVENTS_BY_DATE } from '../mockData';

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

const formatDurationShort = (totalMinutes) => {
  if (!totalMinutes) return null;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};

function Calendar({ dates, today }) {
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
          const totalMinutes = (EVENTS_BY_DATE[iso] || []).reduce(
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
              {singleDay && (
                <span className="calendar-headers__duration">
                  {durationLabel ? `${durationLabel} tracked` : 'No time tracked'}
                </span>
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
            const events = EVENTS_BY_DATE[iso] || [];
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

                {events.map((event) =>
                  event.compact ? (
                    <div
                      className="calendar__event calendar__event--salmon"
                      key={event.id}
                      style={{
                        top: hourToTop(event.startHour),
                        height: HOUR_HEIGHT * (event.endHour - event.startHour),
                      }}
                    >
                      <span className="calendar__event-label">{event.title}</span>
                      <IconVideoCamera className="calendar__event-video" />
                    </div>
                  ) : (
                    <div
                      className="calendar__event calendar__event--teal"
                      key={event.id}
                      style={{
                        top: hourToTop(event.startHour),
                        height: HOUR_HEIGHT * (event.endHour - event.startHour),
                      }}
                    >
                      <div className="calendar__event-title">{event.title}</div>
                      <div className="calendar__event-meta">
                        {event.project} · {event.client}
                      </div>
                      <div className="calendar__event-desc">{event.desc}</div>
                      <div className="calendar__event-footer">
                        <span className="calendar__event-duration">
                          <IconClock width={12} height={12} /> {event.durationLabel}
                        </span>
                        <IconDollar width={13} height={13} className="calendar__event-dollar" />
                      </div>
                    </div>
                  )
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Calendar;
