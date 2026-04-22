import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', tags: '', url: '', image: '' });

  const fetchProjects = async () => {
    try {
      const { data } = await api.get('/api/admin/projects');
      setProjects(data);
    } catch (error) {
      toast.error('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, tags: formData.tags.split(',').map(tag => tag.trim()) };
      await api.post('/api/admin/projects', payload);
      toast.success('Project deployed successfully!');
      setIsModalOpen(false);
      setFormData({ title: '', description: '', tags: '', url: '', image: '' });
      fetchProjects();
    } catch (error) {
      toast.error('Failed to create project');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you certain you want to purge this project from the database?')) {
      try {
        await api.delete(`/api/admin/projects/${id}`);
        toast.success('Project deleted entirely.');
        fetchProjects();
      } catch (error) {
        toast.error('Failed to delete project');
      }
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
    <div className="space-y-6 mt-6">
      <div className="flex justify-between items-center bg-id-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-primary-dark">Manage IDH Projects</h1>
          <p className="text-sm text-id-grey mt-1">Deploy and control the portfolio architecture.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 bg-primary-dark text-id-white px-5 py-2.5 rounded-lg font-bold shadow hover:bg-mid-teal transition-all"
        >
          <Plus size={20} /> <span>New Project</span>
        </button>
      </div>

      <div className="bg-id-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
        <table className="w-full whitespace-nowrap">
          <thead>
            <tr className="bg-gray-50 text-left text-xs font-semibold text-id-grey uppercase tracking-wider border-b border-gray-100">
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Category / Tags</th>
              <th className="px-6 py-4">Link URL</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {projects.length === 0 ? (
              <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500">No projects found. Launch one!</td></tr>
            ) : (
              projects.map(project => (
                <tr key={project._id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4 font-bold text-primary-dark">{project.title}</td>
                  <td className="px-6 py-4 text-sm text-id-grey">
                    <div className="flex gap-1 flex-wrap">
                      {project.tags?.map((t, i) => <span key={i} className="px-2 py-1 bg-gray-100 rounded text-xs">{t}</span>)}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-accent-cyan truncate max-w-[200px]">{project.url || 'N/A'}</td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button className="text-mid-teal hover:text-primary-dark transition"><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(project._id)} className="text-red-400 hover:text-red-600 transition"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="bg-id-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden pointer-events-auto">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-primary-dark">Initialize New Build</h2>
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500"><X size={24} /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-id-grey mb-1">Project Title *</label>
                    <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-id-grey mb-1">Description *</label>
                    <textarea required name="description" rows="3" value={formData.description} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-id-grey mb-1">Category / Tags (comma separated)</label>
                    <input type="text" name="tags" value={formData.tags} onChange={handleChange} placeholder="React, Node.js, Fintech" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-id-grey mb-1">Client Link URL</label>
                    <input type="url" name="url" value={formData.url} onChange={handleChange} placeholder="https://" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-id-grey mb-1">Image URL</label>
                    <input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none" />
                  </div>
                  <button type="submit" className="w-full bg-primary-dark text-id-white font-bold py-3 mt-4 rounded-lg shadow hover:bg-mid-teal transition-all">Launch to Database</button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageProjects;
