import React from 'react';

const Hero = () => {
  return (
    <main className="relative">
      {/* Hero Section */}
      <section className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200"></div>
        
        {/* Background Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <div className="w-32 h-32 bg-starbucks-green rounded-full"></div>
        </div>
        <div className="absolute bottom-20 right-10 opacity-10">
          <div className="w-48 h-48 bg-starbucks-light-green rounded-full"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-800 mb-6 leading-tight">
                Starbucks<br />
                <span className="text-starbucks-green">at Home</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
                Насолоджуйтесь улюбленою кавою Starbucks у затишку власного дому
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="btn-primary">
                  Дізнатися більше
                </button>
                <button className="btn-secondary">
                  Переглянути продукти
                </button>
              </div>
            </div>

            {/* Right Content - Products */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {/* Coffee Products */}
                <div className="space-y-6">
                  <div className="product-shadow bg-white rounded-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                    <div className="w-full h-48 bg-starbucks-green rounded-lg mb-4 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                        <img src="/images/starbucks-logo.png" alt="Starbucks" className="w-10 h-10" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-800 text-center">Pike Place Roast</h3>
                  </div>
                  
                  <div className="product-shadow bg-white rounded-2xl p-6 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                    <div className="w-full h-32 bg-yellow-400 rounded-lg mb-4 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                        <img src="/images/starbucks-logo.png" alt="Starbucks" className="w-8 h-8" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-800 text-center text-sm">Breakfast Blend</h3>
                  </div>
                </div>

                <div className="space-y-6 mt-8">
                  <div className="product-shadow bg-white rounded-2xl p-6 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                    <div className="w-full h-48 bg-starbucks-green rounded-lg mb-4 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                        <img src="/images/starbucks-logo.png" alt="Starbucks" className="w-10 h-10" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-800 text-center">Veranda Blend</h3>
                  </div>
                  
                  <div className="product-shadow bg-white rounded-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                    <div className="w-full h-32 bg-orange-400 rounded-lg mb-4 flex items-center justify-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                        <img src="/images/starbucks-logo.png" alt="Starbucks" className="w-8 h-8" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-800 text-center text-sm">Espresso Roast</h3>
                  </div>
                </div>
              </div>

              {/* Coffee Accessories */}
              <div className="absolute -left-8 top-1/2 transform -translate-y-1/2">
                <div className="w-16 h-20 bg-gray-800 rounded-t-full rounded-b-sm"></div>
              </div>
              <div className="absolute -right-8 bottom-1/4">
                <div className="w-12 h-12 bg-starbucks-green rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coffee & Recipes Section */}
      <section className="py-20 bg-starbucks-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Кава</h2>
            <h3 className="text-2xl text-gray-600">Рецепти</h3>
          </div>
          
          <div className="w-32 h-32 bg-starbucks-green rounded-full mx-auto mb-12 flex items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <img src="/images/starbucks-logo.png" alt="Starbucks" className="w-10 h-10" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;