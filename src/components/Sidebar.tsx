import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings,
  User 
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Package, label: 'Products', path: '/products' },
  { icon: ShoppingCart, label: 'Orders', path: '/orders' },
  { icon: Users, label: 'Customers', path: '/customers' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-primary-container text-white shadow-xl transition-all duration-300">
      <div className="p-8 border-b border-white/5">
        <h1 className="text-xl font-bold tracking-tight text-white">Multikon Erindotama</h1>
        <p className="mt-1 text-xs uppercase tracking-widest text-on-primary-container">Industrial Admin</p>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 text-on-primary-container rounded-lg transition-all duration-200 hover:bg-white/5 hover:text-white",
              isActive && "sidebar-active text-secondary-container bg-white/5 font-semibold"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
          <div className="flex items-center justify-center w-10 h-10 font-bold rounded-lg bg-secondary-container text-on-secondary-container">
            AD
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate text-white">Administrator</p>
            <p className="text-xs truncate text-on-primary-container">admin@multikon.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
