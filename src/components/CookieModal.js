import React from 'react';
import { X } from 'lucide-react';

const CookieModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 modal-overlay flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        
        <div className="text-center mb-6">
          <img 
            src="/images/starbucks-logo.png" 
            alt="Starbucks" 
            className="h-12 w-12 mx-auto mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Налаштування файлів cookie
          </h3>
        </div>
        
        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          Ми використовуємо файли cookie та подібні технології для покращення вашого досвіду користування нашим веб-сайтом, персоналізації контенту та реклами, надання функцій соціальних мереж та аналізу нашого трафіку. Ми також передаємо інформацію про ваше використання нашого сайту нашим партнерам із соціальних мереж, реклами та аналітики.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={onClose}
            className="flex-1 bg-starbucks-green text-white py-3 px-6 rounded-full font-medium hover:bg-starbucks-dark-green transition-colors"
          >
            Прийняти все
          </button>
          <button 
            onClick={onClose}
            className="flex-1 border-2 border-starbucks-green text-starbucks-green py-3 px-6 rounded-full font-medium hover:bg-starbucks-green hover:text-white transition-all"
          >
            Налаштувати файли cookie
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieModal;