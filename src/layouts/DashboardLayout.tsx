import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  HomeIcon,
  UserIcon,
  CogIcon,
  ChartBarIcon,
  DocumentTextIcon,
  CreditCardIcon,
  BeakerIcon,
  FolderIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { clsx } from 'clsx';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  path: string;
  children?: NavItem[];
  badge?: string | number;
}

const navigation: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: HomeIcon,
    path: '/',
  },
  {
    id: 'users',
    label: 'User Management',
    icon: UserIcon,
    path: '/users',
  },
  {
    id: 'api',
    label: 'API Management',
    icon: BeakerIcon,
    path: '/api',
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: FolderIcon,
    path: '/projects',
  },
  {
    id: 'subscriptions',
    label: 'Subscriptions',
    icon: CreditCardIcon,
    path: '/subscriptions',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: ChartBarIcon,
    path: '/analytics',
  },
  {
    id: 'documents',
    label: 'Document Generation',
    icon: DocumentTextIcon,
    path: '/documents',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: CogIcon,
    path: '/settings',
  },
];

const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!isAuthenticated) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      <div
        className={clsx(
          'fixed inset-0 z-50 lg:hidden',
          sidebarOpen ? 'block' : 'hidden'
        )}
      >
        <div className="fixed inset-0 bg-gray-900/80" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white">
          <div className="flex h-16 items-center justify-between px-6">
            <h1 className="text-xl font-bold text-gray-900">Perplexity Admin</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navigation.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={clsx(
                  'sidebar-item',
                  location.pathname === item.path ? 'active' : ''
                )}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
                {item.badge && (
                  <span className="ml-auto rounded-full bg-primary-100 px-2 py-1 text-xs font-medium text-primary-900">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-grow flex-col overflow-y-auto bg-white border-r border-gray-200">
          <div className="flex h-16 items-center px-6">
            <h1 className="text-xl font-bold text-gray-900">Perplexity Admin</h1>
          </div>
          <nav className="flex-1 space-y-1 px-3 py-4">
            {navigation.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className={clsx(
                  'sidebar-item',
                  location.pathname === item.path ? 'active' : ''
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
                {item.badge && (
                  <span className="ml-auto rounded-full bg-primary-100 px-2 py-1 text-xs font-medium text-primary-900">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <button
            type="button"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Bars3Icon className="h-6 w-6 text-gray-500" />
          </button>

          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <div className="flex flex-1" />
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              <div className="hidden lg:block">
                <div className="flex items-center">
                  <span className="text-sm text-gray-700">Welcome,</span>
                  <span className="ml-2 text-sm font-medium text-gray-900">
                    {user?.first_name || user?.username}
                  </span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
                title="Logout"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="py-6">
          <div className="px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;