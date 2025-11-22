import { Link } from 'react-router-dom';
import { Bot, Shield, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <Bot className="h-6 w-6 text-cyan-400" />
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                TechLearn Pro
              </span>
            </Link>
            <p className="text-gray-400 text-sm">
              Master the future of technology with our comprehensive robotics and cybersecurity courses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200">Home</Link>
              <Link to="/courses" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200">Courses</Link>
              <Link to="/about" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200">About</Link>
              <Link to="/contact" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200">Contact</Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <div className="space-y-2">
              <Link to="/courses?category=robotics" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200">Robotics</Link>
              <Link to="/courses?category=cybersecurity" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200">Cyber Security</Link>
              <Link to="/dashboard" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200">Student Dashboard</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-4 w-4" />
                <span className="text-sm">support@techlearnpro.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 TechLearn Pro. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;
