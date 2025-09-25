import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-3 py-2 rounded-lg font-bold text-xl inline-block">
              ⚽ FootyJerseys
            </div>
            <p className="text-gray-400 leading-relaxed">
              Votre référence pour les maillots de football authentiques des plus grands clubs et équipes nationales.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, index) => (
                <button key={index} className="text-gray-400 hover:text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              {['Accueil', 'Catalogue', 'Promotions', 'Nouveautés', 'Best-sellers'].map((link) => (
                <li key={link}>
                  <button className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Catégories</h3>
            <ul className="space-y-2">
              {['Maillots clubs', 'Équipes nationales', 'Éditions spéciales', 'Vintage', 'Enfants'].map((category) => (
                <li key={category}>
                  <button className="text-gray-400 hover:text-white transition-colors">
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Recevez nos offres exclusives et les dernières nouveautés.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white focus:outline-none focus:border-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-lg transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              <p>&copy; 2024 FootyJerseys. Tous droits réservés.</p>
            </div>
            <div className="flex space-x-6 text-sm">
              {['Mentions légales', 'Politique de confidentialité', 'CGV', 'Contact'].map((link) => (
                <button key={link} className="text-gray-400 hover:text-white transition-colors">
                  {link}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;