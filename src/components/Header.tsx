import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] backdrop-blur-lg bg-opacity-95 shadow-lg"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-[#007BFF]">C</span>
            </div>
            <span className="text-white text-xl sm:text-2xl font-bold">CoordConnect</span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-8">
            {['Tableau de bord', 'Projets', 'Messagerie', 'Calendrier'].map((item, index) => (
              <motion.a
                key={index}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="text-white hover:text-[#40E0D0] transition-colors duration-300 text-base font-medium relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#40E0D0] group-hover:w-full transition-all duration-300"></span>
              </motion.a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(64, 224, 208, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-white text-[#007BFF] rounded-full font-semibold hover:bg-[#40E0D0] hover:text-white transition-all duration-300"
            >
              Se connecter
            </motion.button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4"
          >
            {['Tableau de bord', 'Projets', 'Messagerie', 'Calendrier'].map((item, index) => (
              <motion.a
                key={index}
                href={`#${item.toLowerCase()}`}
                whileTap={{ scale: 0.95 }}
                className="block py-2 text-white hover:text-[#40E0D0] transition-colors duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="mt-4 w-full px-6 py-2 bg-white text-[#007BFF] rounded-full font-semibold hover:bg-[#40E0D0] hover:text-white transition-all duration-300"
            >
              Se connecter
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
