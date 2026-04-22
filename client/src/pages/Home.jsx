import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import ServiceForm from '../components/ServiceForm';
import ClassForm from '../components/ClassForm';
import { Code, Palette, GraduationCap, ArrowRight } from 'lucide-react';

const mockProjects = [
  {
    id: 1,
    title: 'Nexus Flow',
    description: 'A high-frequency trading dashboard with real-time WebSocket integration and dark mode UI.',
    tags: ['React', 'Node.js', 'WebSockets'],
    image: null,
    url: 'https://example.com'
  },
  {
    id: 2,
    title: 'Aura E-Commerce',
    description: 'Scalable storefront architecture processing $1M+ in monthly volume with sub-second page loads.',
    tags: ['Next.js', 'Tailwind', 'Stripe'],
    image: null,
    url: 'https://example.com'
  },
  {
    id: 3,
    title: 'Sentinel Admin',
    description: 'Internal tool for user data management featuring advanced RBAC and complex charting.',
    tags: ['Vue', 'Express', 'MongoDB'],
    image: null,
    url: null
  }
];

const Home = () => {
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isClassModalOpen, setIsClassModalOpen] = useState(false);

  return (
    <div className="bg-id-white w-full">
      <Hero onBookService={() => setIsServiceModalOpen(true)} />

      {/* Bento Grid: What We Do */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">Our Arsenal</h2>
            <p className="text-id-grey mt-2">The complete triad of digital domination.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bento Box 1 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-id-white p-8 rounded-2xl shadow-sm border border-gray-100 md:col-span-2 relative overflow-hidden group cursor-pointer"
              onClick={() => setIsServiceModalOpen(true)}
            >
              <div className="relative z-10">
                <Code size={40} className="text-mid-teal mb-6" />
                <h3 className="text-2xl font-bold text-primary-dark mb-3">Technical Web Architecture</h3>
                <p className="text-id-grey/80 max-w-md">We don't just build websites; we engineer scalable, secure, and blazingly fast full-stack applications tailored to your exact business logic.</p>
                
                <div className="mt-8 flex items-center text-accent-cyan font-bold group-hover:underline">
                  Initiate Build <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

            {/* Bento Box 2 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-primary-dark text-id-white p-8 rounded-2xl shadow-sm relative overflow-hidden group cursor-pointer"
              onClick={() => setIsServiceModalOpen(true)}
            >
              <div className="relative z-10">
                <Palette size={40} className="text-accent-cyan mb-6" />
                <h3 className="text-2xl font-bold mb-3">Strategic Visual Identity</h3>
                <p className="text-id-white/80">Premium, conversion-focused UI/UX design that captures attention and conveys absolute authority.</p>
                <div className="mt-8 flex items-center text-accent-cyan font-bold group-hover:underline">
                  Rebrand Now <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>

            {/* Bento Box 3 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-mid-teal text-id-white p-8 rounded-2xl shadow-sm md:col-span-3 flex flex-col md:flex-row items-center justify-between group cursor-pointer overflow-hidden relative"
              onClick={() => setIsClassModalOpen(true)}
            >
              <div className="absolute top-0 right-0 p-12 opacity-10 transform translate-x-4 -translate-y-4">
                 <GraduationCap size={200} />
              </div>
              <div className="max-w-2xl relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 flex items-center gap-3">
                  <GraduationCap size={32} /> IDH Academy
                </h3>
                <p className="text-id-white/90 text-lg">Elite technical training. Master modern full-stack development and graduate from consumer to creator.</p>
              </div>
              <div className="mt-6 md:mt-0 relative z-10">
                <button className="bg-id-white text-primary-dark px-6 py-3 rounded font-bold hover:bg-gray-100 transition-colors shadow flex items-center">
                  Apply for Admission
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Recent Dominations */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">Recent Dominations</h2>
              <p className="text-id-grey mt-2">A selection of architecture deployed live.</p>
            </div>
            <button className="mt-4 md:mt-0 text-mid-teal font-bold hover:underline flex items-center">
              View All Architecture <ArrowRight size={18} className="ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <ServiceForm isOpen={isServiceModalOpen} onClose={() => setIsServiceModalOpen(false)} />
      <ClassForm isOpen={isClassModalOpen} onClose={() => setIsClassModalOpen(false)} />
    </div>
  );
};

export default Home;
