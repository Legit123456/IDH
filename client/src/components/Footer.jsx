import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-id-white pt-16 pb-8 border-t border-gray-100 mt-auto">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <img src={logo} alt="IDH Logo" className="h-12 w-auto mb-6" />
            <p className="text-id-grey text-sm tracking-wide leading-relaxed">
              Engineering high-performance digital domains through precision design and full-stack architecture.
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="text-primary-dark font-bold mb-4 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-id-grey hover:text-accent-cyan text-sm transition-colors">About Us</a></li>
              <li><a href="#" className="text-id-grey hover:text-accent-cyan text-sm transition-colors">Careers</a></li>
              <li><a href="#" className="text-id-grey hover:text-accent-cyan text-sm transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-primary-dark font-bold mb-4 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-id-grey hover:text-accent-cyan text-sm transition-colors">Web Development</a></li>
              <li><a href="#" className="text-id-grey hover:text-accent-cyan text-sm transition-colors">Visual Identity</a></li>
              <li><a href="#" className="text-id-grey hover:text-accent-cyan text-sm transition-colors">IDH Academy</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-primary-dark font-bold mb-4 uppercase tracking-wider text-sm">Follow Us</h4>
            <div className="flex space-x-4">
              <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-id-grey hover:text-mid-teal transition-colors"><FaFacebook size={20}/></motion.a>
              <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-id-grey hover:text-mid-teal transition-colors"><FaTwitter size={20}/></motion.a>
              <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-id-grey hover:text-mid-teal transition-colors"><FaLinkedin size={20}/></motion.a>
              <motion.a whileHover={{ scale: 1.1 }} href="#" className="text-id-grey hover:text-mid-teal transition-colors"><FaInstagram size={20}/></motion.a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Infinite Domain Hub. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-dark transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-dark transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
