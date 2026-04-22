import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Plus } from 'lucide-react';

const ManageClasses = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchClasses = async () => {
    try {
      const { data } = await api.get('/api/admin/classes');
      setClasses(data);
    } catch (error) {
      toast.error('Failed to fetch classes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleCreateDummyClass = async () => {
    try {
      await api.post('/api/admin/classes', {
        title: 'Full-Stack MERN Architecture',
        description: 'Elite training cohort going from absolute zero to complex architecture planning.',
        date: new Date(new Date().setMonth(new Date().getMonth() + 1)), // Next month
        price: 997,
        enrollmentCount: Math.floor(Math.random() * 25)
      });
      toast.success('New Class Cohort Launched');
      fetchClasses();
    } catch (error) {
      toast.error('Failed to create class');
    }
  };

  if (loading) {
    return (
      <div className="bg-id-white rounded-xl shadow-sm p-6 space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse w-48 mb-6"></div>
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded animate-pulse w-full"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 mt-6">
      <div className="flex justify-between items-center bg-id-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-primary-dark">Academy Class Manager</h1>
          <p className="text-sm text-id-grey mt-1">Control active cohorts and monitor student density.</p>
        </div>
        <button 
          onClick={handleCreateDummyClass}
          className="flex items-center space-x-2 bg-primary-dark text-id-white px-5 py-2.5 rounded-lg font-bold shadow hover:bg-mid-teal transition-all"
        >
          <Plus size={20} /> <span>Open New Cohort</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.length === 0 ? (
          <div className="col-span-full p-8 text-center text-gray-500 bg-id-white rounded-xl border border-gray-100">No active classes scheduling right now.</div>
        ) : (
          classes.map(cls => (
            <div key={cls._id} className="bg-id-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg text-primary-dark">{cls.title}</h3>
                <span className="bg-green-100 text-green-800 text-xs font-black px-3 py-1 rounded-full">${cls.price}</span>
              </div>
              <p className="text-sm text-id-grey/80 mb-6 flex-grow">{cls.description}</p>
              
              <div className="bg-gray-50 rounded-lg p-4 flex justify-between items-center border border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 font-semibold mb-1">Start Date</p>
                  <p className="font-bold text-primary-dark text-sm">{new Date(cls.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 font-semibold mb-1">Enrolled</p>
                  <p className="font-black text-mid-teal text-xl">{cls.enrollmentCount}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManageClasses;
