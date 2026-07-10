import { useEffect, useRef } from 'react';
import './Calendar.css';
import { IconClock, IconDollar, IconVideoCamera } from './Icons';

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

function Calendar() {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = hourToTop(8);
    }
  }, []);

  return (
    <div className="calendar" ref={scrollRef}>
      <div className="calendar__gutter">
        {HOURS.map((hour) => (
          <div className="calendar__hour-label" key={hour} style={{ height: HOUR_HEIGHT }}>
            <span>{formatHour(hour)}</span>
          </div>
        ))}
      </div>

      <div className="calendar__grid">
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

        <div
          className="calendar__event calendar__event--teal"
          style={{ top: hourToTop(9), height: HOUR_HEIGHT * 1.25 }}
        >
          <div className="calendar__event-title">Researching</div>
          <div className="calendar__event-meta">Test Project · Test Client</div>
          <div className="calendar__event-desc">Preparing for Assignment</div>
          <div className="calendar__event-footer">
            <span className="calendar__event-duration">
              <IconClock width={12} height={12} /> 1h 15m
            </span>
            <IconDollar width={13} height={13} className="calendar__event-dollar" />
          </div>
        </div>

        <div
          className="calendar__event calendar__event--salmon"
          style={{ top: hourToTop(11), height: 36 }}
        >
          <span className="calendar__event-label">Daily Meetings</span>
          <IconVideoCamera className="calendar__event-video" />
        </div>
      </div>
    </div>
  );
}

export default Calendar;
