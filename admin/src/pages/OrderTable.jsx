import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';

const OrderTable = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/api/admin/orders');
      setOrders(data);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.patch(`/api/admin/orders/${orderId}`, { status: newStatus });
      toast.success('Order status updated!');
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  if (loading) {
    return (
      <div className="bg-id-white rounded-xl shadow-sm p-6 space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse w-48 mb-6"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-100 rounded animate-pulse w-full"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-id-white shadow-sm rounded-xl border border-gray-100 overflow-hidden mt-6">
      <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h2 className="text-xl font-bold text-primary-dark">Service Orders Tracker</h2>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap">
          <thead>
            <tr className="bg-gray-50 text-left text-xs font-semibold text-id-grey uppercase tracking-wider border-b border-gray-100">
              <th className="px-6 py-4">Client Name</th>
              <th className="px-6 py-4">Service Type</th>
              <th className="px-6 py-4 max-w-xs">Project Brief</th>
              <th className="px-6 py-4">Status Tracker</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No active orders found in the database.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 border-r border-gray-50">
                    <div className="font-semibold text-primary-dark">{order.userId?.fullName || 'Unknown'}</div>
                    <div className="text-xs text-gray-500">{order.userId?.email}</div>
                  </td>
                  <td className="px-6 py-4 border-r border-gray-50 font-medium text-id-grey">
                    {order.serviceType}
                  </td>
                  <td className="px-6 py-4 max-w-xs border-r border-gray-50 text-gray-600 whitespace-pre-wrap">
                    <div className="max-h-24 overflow-y-auto pr-2">
                       {typeof order.projectBrief === 'object' ? JSON.stringify(order.projectBrief, null, 2) : order.projectBrief}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className={`font-semibold text-sm rounded-full px-4 py-1.5 border-0 focus:ring-2 focus:ring-accent-cyan cursor-pointer transition-colors ${
                        order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        order.status === 'In-Progress' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Consulting' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <option value="Pending" className="bg-white text-gray-800">Pending</option>
                      <option value="Consulting" className="bg-white text-gray-800">Consulting</option>
                      <option value="In-Progress" className="bg-white text-gray-800">In-Progress</option>
                      <option value="Completed" className="bg-white text-gray-800">Completed</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
