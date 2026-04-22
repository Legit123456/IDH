import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const ClassForm = ({ isOpen, onClose }) => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    courseOfInterest: '',
    experienceLevel: '',
    message: ''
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
    toast.success("Academy application submitted successfully! See you in class.");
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
            <div className="bg-id-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden pointer-events-auto">
              <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-mid-teal/5">
                <h2 className="text-2xl font-bold text-mid-teal">IDH Academy</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-id-grey mb-1">Course of Interest <span className="text-red-500">*</span></label>
                  <select required name="courseOfInterest" value={formData.courseOfInterest} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none transition-all">
                    <option value="" disabled>Select a course</option>
                    <option value="Full-Stack Web Development">Full-Stack Web Development</option>
                    <option value="UI/UX Engineering">UI/UX Engineering</option>
                    <option value="Advanced React Architecture">Advanced React Architecture</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-id-grey mb-1">Current Experience Level <span className="text-red-500">*</span></label>
                  <select required name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none transition-all">
                    <option value="" disabled>Select your level</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-id-grey mb-1">Why do you want to join?</label>
                  <textarea name="message" rows="3" value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent-cyan outline-none transition-all resize-none" placeholder="Your aspirations..." />
                </div>
                
                <div className="pt-4">
                  <button type="submit" className="w-full bg-mid-teal text-id-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors shadow-md">
                    Enroll Now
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

export default ClassForm;
