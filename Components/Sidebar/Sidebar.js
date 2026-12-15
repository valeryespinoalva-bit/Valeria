import { NavLink } from 'react-router-dom';
import { X, Home, Users, Activity, ClipboardList, FileText, BookOpen, Settings } from 'lucide-react';
import './Sidebar.css';
import logo from '../../logo.png';

const links = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/usuarios', label: 'Usuarios', icon: Users },
  { to: '/actividades', label: 'Actividades', icon: Activity },
  { to: '/asignaciones', label: 'Asignaciones', icon: ClipboardList },
  { to: '/evaluaciones', label: 'Evaluaciones', icon: FileText },
  { to: '/estudiantes', label: 'Estudiantes', icon: BookOpen },
  { to: '/configuracion', label: 'Configuración', icon: Settings },
];

function Sidebar({ open, onClose }) {
  return (
    <aside className={`sidebar ${open ? '' : 'closed'}`}>
      <div className="sidebar-head">
        <button className="icon-btn" onClick={onClose}>
          <X size={18} />
        </button>
        <img src={logo} alt="Logo" className="sidebar-logo" />
      </div>
      <nav>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `side-link ${isActive ? 'active' : ''}`}
          >
            <Icon size={16} /> {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;