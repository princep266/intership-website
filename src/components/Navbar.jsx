import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 glass-nav"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo with AI theme */}
        <motion.div 
          className="flex items-center space-x-3"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <div className="w-10 h-10 rounded-xl ai-gradient flex items-center justify-center neon-glow">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-ai-gradient font-display">AIIntern</h1>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          <NavLink 
            to="/" 
            end 
            className={({isActive}) => `relative px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
              isActive 
                ? 'text-primary-400 bg-primary-500/10' 
                : 'text-slate-300 hover:text-primary-400 hover:bg-white/5'
            }`}
          >
            Home
          </NavLink>
          <NavLink 
            to="/dashboard" 
            className={({isActive}) => `relative px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
              isActive 
                ? 'text-primary-400 bg-primary-500/10' 
                : 'text-slate-300 hover:text-primary-400 hover:bg-white/5'
            }`}
          >
            Dashboard
          </NavLink>
          <NavLink 
            to="/for-corporates" 
            className={({isActive}) => `relative px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
              isActive 
                ? 'text-primary-400 bg-primary-500/10' 
                : 'text-slate-300 hover:text-primary-400 hover:bg-white/5'
            }`}
          >
            For Companies
          </NavLink>
          <NavLink 
            to="/about" 
            className={({isActive}) => `relative px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
              isActive 
                ? 'text-primary-400 bg-primary-500/10' 
                : 'text-slate-300 hover:text-primary-400 hover:bg-white/5'
            }`}
          >
            About
          </NavLink>
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <NavLink 
            to="/login" 
            className="px-4 py-2 text-slate-300 hover:text-primary-400 transition-colors font-medium"
          >
            Sign In
          </NavLink>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-button px-6 py-3 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <NavLink to="/signup">Get Started</NavLink>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-2 rounded-lg glass-card hover:bg-white/10 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden glass-card mx-6 mt-4 p-6 rounded-2xl"
        >
          <div className="flex flex-col space-y-4">
            <NavLink to="/" end className="text-slate-300 hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-white/5 transition-colors">Home</NavLink>
            <NavLink to="/dashboard" className="text-slate-300 hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-white/5 transition-colors">Dashboard</NavLink>
            <NavLink to="/for-corporates" className="text-slate-300 hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-white/5 transition-colors">For Companies</NavLink>
            <NavLink to="/about" className="text-slate-300 hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-white/5 transition-colors">About</NavLink>
            <div className="mt-4 space-y-3">
              <NavLink to="/login" className="block text-slate-300 hover:text-primary-400 py-2 px-4 rounded-lg hover:bg-white/5 transition-colors">Sign In</NavLink>
              <NavLink to="/signup" className="block glass-button px-6 py-3 rounded-xl font-semibold text-white text-center">Get Started</NavLink>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
