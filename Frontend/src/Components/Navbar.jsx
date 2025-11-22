import { BookDashed, Bot, Contact, Shield, User } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-cyan-500/20 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex justify-between h-20 items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Bot className="h-8 w-8 text-cyan-500" />
          <Shield className="h-8 w-8 text-cyan-600" />
          <h1 className="text-2xl font-bold text-gray-800">TechLearn_Pro</h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex gap-8 text-gray-700 font-medium">
            <Link to="/" className="hover:text-cyan-500 transition-colors duration-200">Home</Link>
            <Link to="course" className="hover:text-cyan-500 transition-colors duration-200">Course</Link>
            <Link to="about" className="hover:text-cyan-500 transition-colors duration-200">About</Link>
            <Link to="contact" className="hover:text-cyan-500 transition-colors duration-200">Contact</Link>
          </div>

          {/* User Links */}
          <div className="flex gap-6 items-center">
            <Link to="dashboard" className="flex items-center gap-2 text-gray-700 hover:text-cyan-500 transition-colors duration-200">
              <User className="h-5 w-5" /> Dashboard
            </Link>
            <Link to="login" className="text-gray-700 hover:text-cyan-500 transition-colors duration-200">Login</Link>
            <Link to="signup" className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors duration-200">Sign Up</Link>
          </div>
        </div>

        {/* Mobile Menu Placeholder */}
        <div className="md:hidden">
          {/* Here you can add a hamburger icon for mobile */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
