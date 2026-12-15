import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, User } from 'lucide-react';
import Sidebar from '../Sidebar/Sidebar';
import Boton from '../Button/Button';
import './Layout.css';

function Layout() {
  const [open, setOpen] = useState(true);

  return (
    <div className="layout">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="layout-main">
        <header className="topbar">
          <button className="icon-btn" onClick={() => setOpen(!open)}>
            <Menu />
          </button>
          <div className="topbar-right">
            <Boton>Button</Boton>
            <div className="avatar">
              <User size={20} />
            </div>
          </div>
        </header>
        <main className="layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;