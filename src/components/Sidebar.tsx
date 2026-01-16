import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Car,
  FileText,
  Settings,
  ClipboardList,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Locations', href: '/rentals', icon: ClipboardList },
  { name: 'Véhicules', href: '/vehicles', icon: Car },
  { name: 'Contrats', href: '/contracts', icon: FileText },
  { name: 'Paramètres', href: '/settings', icon: Settings }
];

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar = ({ isMobileOpen = false, onMobileClose }: SidebarProps) => {
  return (
    <>
      {/* Overlay pour mobile */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        w-64 bg-gray-900 min-h-screen fixed left-0 top-0 z-50
        transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white text-2xl font-bold">Rental Auto</h1>
              <p className="text-gray-400 text-sm mt-1">Gestion de location</p>
            </div>
            <button
              onClick={onMobileClose}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        <nav className="mt-8 px-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={onMobileClose}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 mb-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                <Icon className="w-5 h-5 mr-3" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </>
  );
};

