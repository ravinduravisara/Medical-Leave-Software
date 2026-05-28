import { Outlet } from 'react-router-dom';

import Header from './Header';
import Sidebar from './Sidebar';

export default function MainLayout() {
  return (
    <div className="appShell">
      <Sidebar />
      <div className="appShell__main">
        <Header />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
