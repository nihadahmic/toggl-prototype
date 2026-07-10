import './Sidebar.css';
import {
  IconClock,
  IconActivity,
  IconReports,
  IconFolder,
  IconChecklist,
  IconTimeline,
  IconStar,
  IconPerson,
  IconCheckCircle,
  IconTimeOff,
  IconDownload,
  IconSettings,
  IconUpgrade,
  IconMenu,
  IconChevronDown,
} from './Icons';

const NavItem = ({ icon, label, active, badge, trailing }) => (
  <div className={`nav-item${active ? ' nav-item--active' : ''}`}>
    <span className="nav-item__icon">{icon}</span>
    <span className="nav-item__label">{label}</span>
    {badge && <span className="nav-item__badge">{badge}</span>}
    {trailing && <span className="nav-item__trailing">{trailing}</span>}
  </div>
);

const FavoriteItem = ({ color, label }) => (
  <div className="nav-item">
    <span className="nav-item__icon">
      <IconFolder style={{ color }} />
    </span>
    <span className="nav-item__label">{label}</span>
  </div>
);

function Sidebar({ runningLabel }) {
  return (
    <div className="sidebar">
      <div className="icon-rail">
        <div className="icon-rail__top">
          <div className="icon-rail__power">⏻</div>
          <div className="icon-rail__version">2.0</div>
        </div>
        <div className="icon-rail__middle">
          <IconMenu />
        </div>
        <div className="icon-rail__bottom">
          <div className="icon-rail__avatar">NA</div>
          <div className="icon-rail__trial-badge">13d</div>
          <div className="icon-rail__icon">➤</div>
          <div className="icon-rail__icon">?</div>
        </div>
      </div>

      <aside className="sidebar__main">
        <div className="sidebar__workspace">
          <div className="sidebar__workspace-name">67Ccs6k8rc's organ...</div>
          <IconChevronDown className="sidebar__workspace-chevron" />
        </div>

        <nav className="sidebar__nav">
          <div className="sidebar__section">
            <div className="sidebar__section-label">Track</div>
            <NavItem
              icon={<IconClock />}
              label="Timer"
              active
              trailing={runningLabel ? <span className="nav-item__timer">{runningLabel}</span> : null}
            />
            <NavItem icon={<IconActivity />} label="My activity" />
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-label">Analyze</div>
            <NavItem icon={<IconReports />} label="Reports" />
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-label">Plan</div>
            <NavItem icon={<IconFolder />} label="Projects" />
            <NavItem icon={<IconChecklist />} label="Tasks" />
            <NavItem icon={<IconTimeline />} label="Timeline" trailing={<IconStar />} />
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-label">Manage</div>
            <NavItem icon={<IconPerson />} label="Members" />
            <NavItem icon={<IconCheckCircle />} label="Approvals" />
            <NavItem icon={<IconTimeOff />} label="Time off" badge="Pro" />
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-label">Favorites</div>
            <FavoriteItem color="var(--color-teal)" label="Test Project" />
            <FavoriteItem color="var(--color-salmon)" label="StyleCo Website..." />
            <FavoriteItem color="var(--color-purple)" label="GreenLeaf Social..." />
          </div>
        </nav>

        <div className="sidebar__footer">
          <NavItem icon={<IconDownload />} label="Download apps" />
          <NavItem icon={<IconSettings />} label="Settings" />
          <div className="nav-item sidebar__upgrade">
            <span className="nav-item__icon">
              <IconUpgrade />
            </span>
            <span className="nav-item__label">Upgrade</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default Sidebar;
