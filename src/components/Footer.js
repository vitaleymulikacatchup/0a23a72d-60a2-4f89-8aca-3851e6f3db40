import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-starbucks-light-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img 
              src="/images/starbucks-logo.png" 
              alt="Starbucks" 
              className="h-12 w-12 mb-4 filter brightness-0 invert"
            />
            <p className="text-sm text-gray-300 leading-relaxed">
              Насолоджуйтесь улюбленою кавою Starbucks у затишку власного дому
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Швидкі посилання</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Про каву</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Рецепти</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Продукти</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Підтримка</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Правова інформація</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Політика конфіденційності</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Умови використання</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Файли cookie</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Доступність</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Контакти</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Зв'язатися з нами</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Зворотний зв'язок</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Кар'єра</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Преса</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2024 Starbucks Corporation. Всі права захищені.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Дізнатися про нас
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Зареєструватися для нас
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;