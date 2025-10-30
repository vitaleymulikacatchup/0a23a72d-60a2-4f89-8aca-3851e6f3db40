import React, { useState } from 'react';
import { Search, Globe, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-starbucks-green font-medium transition-colors">
              Про каву Starbucks®
            </a>
            <a href="#" className="text-gray-700 hover:text-starbucks-green font-medium transition-colors">
              Зробити вдома
            </a>
            <a href="#" className="text-gray-700 hover:text-starbucks-green font-medium transition-colors">
              Дізнатися більше
            </a>
          </nav>

          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/images/starbucks-logo.png" 
              alt="Starbucks" 
              className="h-12 w-12"
            />
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Пошук" 
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-starbucks-green focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <button className="p-2 text-gray-700 hover:text-starbucks-green transition-colors">
              <Globe className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-700 hover:text-starbucks-green transition-colors">
              <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-2 space-y-2">
            <a href="#" className="block py-2 text-gray-700 hover:text-starbucks-green font-medium">
              Про каву Starbucks®
            </a>
            <a href="#" className="block py-2 text-gray-700 hover:text-starbucks-green font-medium">
              Зробити вдома
            </a>
            <a href="#" className="block py-2 text-gray-700 hover:text-starbucks-green font-medium">
              Дізнатися більше
            </a>
            <div className="pt-4 pb-2">
              <input 
                type="text" 
                placeholder="Пошук" 
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-starbucks-green focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;