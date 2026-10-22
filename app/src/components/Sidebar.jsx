import React from 'react';
import {
  LayoutDashboard,
  Wifi,
  Router,
  Users,
  BarChart2,
  Settings,
  CreditCard,
  FileText,
  History,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Wifi, label: 'Radius' },
    { icon: Router, label: 'MikroTik' },
    { icon: Users, label: 'Hotspot Users' },
    { icon: CreditCard, label: 'Vouchers' },
    { icon: BarChart2, label: 'Traffic' },
    { icon: History, label: 'Logs' },
    { icon: FileText, label: 'Reports' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      <aside className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 transition-transform duration-300 transform
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:h-auto lg:pt-16
      `}>
        <div className="flex items-center justify-between p-4 lg:hidden">
          <span className="text-xl font-bold text-primary">Menu</span>
          <button onClick={onClose} className="p-2 rounded-md hover:bg-gray-100">
            <X size={24} />
          </button>
        </div>

        <nav className="mt-5 px-2 space-y-1">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`
                group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                ${item.active
                  ? 'bg-primary text-white'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-primary'}
              `}
            >
              <item.icon className={`mr-3 h-5 w-5 ${item.active ? 'text-white' : 'text-gray-400 group-hover:text-primary'}`} />
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
