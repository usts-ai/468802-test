import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: 'L' },
    { name: 'Twitter', icon: 'T' },
    { name: 'Facebook', icon: 'F' },
    { name: 'Instagram', icon: 'I' },
  ];

  const footerLinks = [
    { title: 'Produit', items: ['Fonctionnalit?s', 'Tarifs', 'S?curit?', 'Int?grations'] },
    { title: 'Entreprise', items: ['? propos', '?quipe', 'Carri?res', 'Contact'] },
    { title: 'Ressources', items: ['Blog', 'Documentation', 'Support', 'Communaut?'] },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#002D62] via-[#007BFF] to-[#7B1FA2] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 mb-4"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-[#007BFF]">C</span>
              </div>
              <span className="text-2xl font-bold">CoordConnect</span>
            </motion.div>
            <p className="text-gray-300 mb-4 max-w-sm">
              La plateforme ultime pour coordonner vos ?quipes et g?rer vos projets avec efficacit? et simplicit?.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#40E0D0] transition-all duration-300"
                >
                  <span className="font-bold">{social.icon}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-bold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.items.map((item, itemIndex) => (
                  <motion.li
                    key={itemIndex}
                    whileHover={{ x: 5 }}
                    className="text-gray-300 hover:text-[#40E0D0] cursor-pointer transition-colors duration-300"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white border-opacity-20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-sm">
              ? 2025 CoordConnect. Tous droits r?serv?s.
            </p>
            <div className="flex space-x-6 text-sm">
              {['Mentions l?gales', 'Politique de confidentialit?', 'CGU'].map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="text-gray-300 hover:text-[#40E0D0] transition-colors duration-300"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
