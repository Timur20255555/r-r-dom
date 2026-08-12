import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#0b0c10] text-gray-400 pt-16 pb-12 px-6 md:px-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Верхняя часть футтера */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
          {/* Колонку с брендом */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                N
              </div>
              <span className="text-lg font-bold tracking-wide">Nexus</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              Build faster, smarter, better. The modern platform for your next big idea.
            </p>
            {/* Иконки / Соцсети */}
            <div className="flex space-x-3 pt-2">
              <div className="w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-300 text-xs font-semibold cursor-pointer transition-colors">
                T
              </div>
              <div className="w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-300 text-xs font-semibold cursor-pointer transition-colors">
                G
              </div>
              <div className="w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center text-gray-300 text-xs font-semibold cursor-pointer transition-colors">
                L
              </div>
            </div>
          </div>

          {/* Колонку Product */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Product</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Roadmap</a></li>
            </ul>
          </div>

          {/* Колонку Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Колонку Legal */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Licenses</a></li>
            </ul>
          </div>
        </div>

        {/* Нижняя часть / Копирайт */}
        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2026 Nexus. All rights reserved.</p>
          <p className="mt-4 md:mt-0">
            Made with <span className="text-red-500">❤️</span> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;