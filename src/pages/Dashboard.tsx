import React, { useState, useEffect } from 'react';
import {
  UsersIcon,
  BeakerIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline';
import { apiService } from '../services/api';
import { DashboardStats, ModelAnalytics, UsageAnalytics } from '../types';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const dashboardStats = await apiService.getDashboardStats();
        setStats(dashboardStats);
      } catch (err: any) {
        setError('Failed to load dashboard data');
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-md p-4">
        <div className="flex">
          <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <p className="mt-1 text-sm text-red-700">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      name: 'Total Users',
      value: stats?.total_users.toLocaleString() || '0',
      icon: UsersIcon,
      change: '+12%',
      changeType: 'increase',
    },
    {
      name: 'Active Subscriptions',
      value: stats?.active_subscriptions.toLocaleString() || '0',
      icon: CheckCircleIcon,
      change: '+8%',
      changeType: 'increase',
    },
    {
      name: 'Requests Today',
      value: stats?.total_requests_today.toLocaleString() || '0',
      icon: BeakerIcon,
      change: '+23%',
      changeType: 'increase',
    },
    {
      name: 'Monthly Revenue',
      value: `$${stats?.total_revenue_month || '0'}`,
      icon: CurrencyDollarIcon,
      change: '+15%',
      changeType: 'increase',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to the Perplexity API Admin Dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">{stat.value}</dd>
                </dl>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    stat.changeType === 'increase'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {stat.change}
                </span>
                <span className="ml-2 text-gray-500">from last month</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Models */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Top Models</h3>
              <ChartBarIcon className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {stats?.top_models?.slice(0, 5).map((model) => (
                <div key={model.model} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{model.model}</p>
                    <p className="text-sm text-gray-500">
                      {model.total_requests.toLocaleString()} requests
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      ${parseFloat(model.avg_cost).toFixed(4)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {model.success_rate.toFixed(1)}% success
                    </p>
                  </div>
                </div>
              ))}
              {(!stats?.top_models || stats.top_models.length === 0) && (
                <p className="text-center text-gray-500 py-4">No model data available</p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Usage */}
        <div className="card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Recent Usage</h3>
              <ClockIcon className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {stats?.recent_usage?.slice(0, 7).map((usage, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(usage.date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-500">
                      {usage.total_requests.toLocaleString()} requests
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      ${parseFloat(usage.total_cost).toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {usage.total_tokens.toLocaleString()} tokens
                    </p>
                  </div>
                </div>
              ))}
              {(!stats?.recent_usage || stats.recent_usage.length === 0) && (
                <p className="text-center text-gray-500 py-4">No usage data available</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => window.location.href = '/users'}
            className="card p-6 text-left hover:shadow-md transition-shadow"
          >
            <UsersIcon className="h-8 w-8 text-primary-600 mb-3" />
            <h4 className="text-base font-medium text-gray-900">Manage Users</h4>
            <p className="text-sm text-gray-500 mt-1">
              Create, edit, and manage user accounts
            </p>
          </button>

          <button
            onClick={() => window.location.href = '/api'}
            className="card p-6 text-left hover:shadow-md transition-shadow"
          >
            <BeakerIcon className="h-8 w-8 text-primary-600 mb-3" />
            <h4 className="text-base font-medium text-gray-900">Test API</h4>
            <p className="text-sm text-gray-500 mt-1">
              Test and monitor API endpoints
            </p>
          </button>

          <button
            onClick={() => window.location.href = '/analytics'}
            className="card p-6 text-left hover:shadow-md transition-shadow"
          >
            <ChartBarIcon className="h-8 w-8 text-primary-600 mb-3" />
            <h4 className="text-base font-medium text-gray-900">View Analytics</h4>
            <p className="text-sm text-gray-500 mt-1">
              Detailed usage and performance analytics
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;