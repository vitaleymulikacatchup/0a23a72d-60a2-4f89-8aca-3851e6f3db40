import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CookieModal from './components/CookieModal';
import Footer from './components/Footer';

function App() {
  const [showCookieModal, setShowCookieModal] = useState(true);

  return (
    <div className="App">
      <Header />
      <Hero />
      <Footer />
      {showCookieModal && (
        <CookieModal onClose={() => setShowCookieModal(false)} />
      )}
    </div>
  );
}

export default App;