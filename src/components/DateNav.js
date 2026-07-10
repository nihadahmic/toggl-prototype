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
  IconPlusSmall,
  IconMinusSmall,
} from './Icons';

function DateNav() {
  return (
    <>
      <div className="datenav">
        <div className="datenav__left">
          <button className="datenav__icon-button">
            <IconChevronLeft />
          </button>
          <div className="datenav__date">
            <IconCalendar width={15} height={15} />
            <span>Jul 13 2026</span>
          </div>
          <button className="datenav__icon-button">
            <IconChevronRight />
          </button>
          <button className="datenav__today-button">Today</button>
        </div>

        <div className="datenav__right">
          <button className="datenav__day-dropdown">
            Day <IconChevronDown />
          </button>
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

      <div className="day-header">
        <div className="day-header__zoom">
          <button className="day-header__zoom-button">
            <IconMinusSmall />
          </button>
          <button className="day-header__zoom-button">
            <IconPlusSmall />
          </button>
        </div>
        <div className="day-header__label">
          <span className="day-header__date-num">13</span>
          <span className="day-header__date-text">
            Mon
            <br />
            <span className="day-header__hours">– / 1h 15m</span>
          </span>
        </div>
      </div>
    </>
  );
}

export default DateNav;
