import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-id-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full"
    >
      <div className="h-48 bg-gray-100 overflow-hidden relative">
        {/* Placeholder for project image */}
        <div className="absolute inset-0 bg-primary-dark/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
           {project.image ? (
             <img src={project.image} alt={project.title} className="w-full h-full object-cover"/>
           ) : (
             <span className="text-primary-dark/20 font-bold text-2xl">{project.title.substring(0, 2).toUpperCase()}</span>
           )}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-xl font-bold text-primary-dark group-hover:text-mid-teal transition-colors">{project.title}</h3>
          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-accent-cyan">
              <ExternalLink size={20} />
            </a>
          )}
        </div>
        
        <p className="text-sm text-id-grey/70 mb-4 flex-grow">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span key={tag} className="text-xs px-2 py-1 bg-gray-100 text-id-grey rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
