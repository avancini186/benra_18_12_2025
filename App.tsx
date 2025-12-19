import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import Home from './pages/Home';
import About from './pages/About';

const App: React.FC = () => {
  // Simple state-based routing for this demo to avoid HashRouter dependency complexity in preview environments
  // where URL modification might be restricted or behave unexpectedly.
  const [currentPage, setCurrentPage] = useState<'home' | 'about'>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Scroll to top on page change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <div className="flex-grow">
        {currentPage === 'home' && <Home />}
        {currentPage === 'about' && <About />}
      </div>

      <Footer />
    </div>
  );
};

export default App;