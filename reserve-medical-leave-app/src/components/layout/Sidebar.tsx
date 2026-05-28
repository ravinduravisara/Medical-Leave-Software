import { NavLink } from 'react-router-dom';

import { routePaths } from '../../routes/routePaths';

const links = [
  { to: routePaths.dashboard, label: 'Dashboard' },
  { to: routePaths.employees, label: 'Employees' },
  { to: routePaths.leaveRequest, label: 'Leave Request' },
  { to: routePaths.leaveBalance, label: 'Leave Balance' },
  { to: routePaths.leaveRules, label: 'Leave Rules' },
  { to: routePaths.reports, label: 'Reports' },
  { to: routePaths.settings, label: 'Settings' },
] as const;

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">Reserve Medical Leave</div>
      <nav className="sidebar__nav">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
            end={l.to === routePaths.dashboard}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
