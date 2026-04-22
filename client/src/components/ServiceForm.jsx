import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const ServiceForm = ({ isOpen, onClose }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    businessName: '',
    currentWebsite: '',
    projectGoals: '',
    budgetRange: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.warn("Please log in to secure your spot");
      onClose();
      navigate('/login');
      return;
    }
    
    // Simulate API Call
    toast.success("Project inquiry submitted successfully! We'll be in touch.");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-id-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden pointer-events-auto">
              <div className="flex justify-between items-center p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-primary-dark">Project Inquiry</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-id-grey mb-1">Business Name <span className="text-red-500">*</span></label>
                  <input required type="text" name="businessName" value={formData.businessName} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none transition-all" placeholder="Acme Corp" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-id-grey mb-1">Current Website (if any)</label>
                  <input type="url" name="currentWebsite" value={formData.currentWebsite} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none transition-all" placeholder="https://example.com" />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-id-grey mb-1">Project Goals <span className="text-red-500">*</span></label>
                  <textarea required name="projectGoals" rows="4" value={formData.projectGoals} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none transition-all resize-none" placeholder="Describe what you want to achieve..." />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-id-grey mb-1">Budget Range <span className="text-red-500">*</span></label>
                  <select required name="budgetRange" value={formData.budgetRange} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none transition-all">
                    <option value="" disabled>Select a range</option>
                    <option value="< $1k">Under $1k</option>
                    <option value="$1k - $5k">$1k - $5k</option>
                    <option value="$5k - $10k">$5k - $10k</option>
                    <option value="$10k+">$10k+</option>
                  </select>
                </div>
                
                <div className="pt-4">
                  <button type="submit" className="w-full bg-primary-dark text-id-white font-bold py-3 rounded-lg hover:bg-mid-teal transition-colors shadow-md">
                    Book Now
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ServiceForm;
