import React, { useEffect, useState } from 'react';
import { Users, ClipboardList, Briefcase, GraduationCap } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-toastify';

const DashboardOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/api/admin/stats');
        setStats(data);
      } catch (error) {
        toast.error('Failed to load dashboard metrics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statsCards = [
    { title: 'Total Users', value: stats?.totalUsers || 0, icon: <Users size={32} className="text-primary-dark" />, bg: 'bg-blue-50' },
    { title: 'Active Projects', value: stats?.totalProjects || 0, icon: <Briefcase size={32} className="text-mid-teal" />, bg: 'bg-teal-50' },
    { title: 'User Orders', value: stats?.totalOrders || 0, icon: <ClipboardList size={32} className="text-accent-cyan" />, bg: 'bg-cyan-50' },
    { title: 'Academy Classes', value: stats?.totalClasses || 0, icon: <GraduationCap size={32} className="text-id-grey" />, bg: 'bg-gray-100' }
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 bg-gray-200 rounded animate-pulse w-64 mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {[...Array(4)].map((_, i) => (
             <div key={i} className="h-32 bg-gray-200 rounded-xl animate-pulse"></div>
           ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary-dark mb-8">Command Center Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, index) => (
          <div key={index} className="bg-id-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow cursor-default">
            <div>
              <p className="text-sm font-semibold text-gray-500 mb-1">{card.title}</p>
              <h3 className="text-4xl font-black text-primary-dark">{card.value}</h3>
            </div>
            <div className={`p-4 rounded-full ${card.bg}`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardOverview;
