import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  CheckSquare,
  RotateCcw,
} from 'lucide-react';
import { useSales } from '../context/SalesContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/leads', label: 'Clientes potenciales', icon: Users },
  { to: '/opportunities', label: 'Oportunidades', icon: Briefcase },
  { to: '/quotes', label: 'Cotizaciones', icon: FileText },
  { to: '/activities', label: 'Seguimientos', icon: CheckSquare },
];

export default function Layout() {
  const { resetDemoData } = useSales();

  const handleReset = () => {
    if (window.confirm('¿Restaurar los datos de demostración iniciales?')) {
      resetDemoData();
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="brand-logo">SF</div>
          <div>
            <h1 className="brand-title">SalesFlow</h1>
            <p className="brand-subtitle">Gestión Comercial</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="btn-reset" onClick={handleReset}>
            <RotateCcw size={15} />
            <span>Restaurar datos demo</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}