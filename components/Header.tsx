import React from 'react';
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react';

interface HeaderProps {
  setCurrentPage: (page: 'home' | 'about') => void;
  currentPage: 'home' | 'about';
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

const Header: React.FC<HeaderProps> = ({ setCurrentPage, currentPage, onOpenCart, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navClass = (page: string) => `cursor-pointer transition-colors ${currentPage === page ? 'text-berna-red font-bold' : 'text-gray-700 hover:text-berna-red'}`;

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setCurrentPage('home')}
        >
          <div className="w-10 h-10 bg-berna-red rounded-full flex items-center justify-center text-white font-bold text-xl">B</div>
          <span className="text-2xl font-bold tracking-tight">Berná</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <span className="cursor-pointer hover:text-berna-red transition-colors">Feminino</span>
          <span className="cursor-pointer hover:text-berna-red transition-colors">Masculino</span>
          <span className="cursor-pointer hover:text-berna-red transition-colors">Acessórios</span>
          <span className="cursor-pointer hover:text-berna-red transition-colors">Promoções</span>
          <span
            className={navClass('about')}
            onClick={() => setCurrentPage('about')}
          >
            Sobre
          </span>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Search
            className="w-5 h-5 text-gray-700 cursor-pointer hover:text-berna-red"
            onClick={onOpenSearch}
          />
          <Heart className="w-5 h-5 text-gray-700 cursor-pointer hover:text-berna-red hidden sm:block" />
          <div
            className="relative cursor-pointer group"
            onClick={onOpenCart}
          >
            <ShoppingBag className="w-5 h-5 text-gray-700 group-hover:text-berna-red" />
            <span className="absolute -top-2 -right-2 bg-berna-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </div>
          <User className="w-5 h-5 text-gray-700 cursor-pointer hover:text-berna-red" />
          <Menu
            className="w-6 h-6 text-gray-700 md:hidden cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-20 left-0 w-full bg-white border-t p-6 flex flex-col gap-6 shadow-lg transition-all duration-300 ease-in-out origin-top ${mobileMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}>
        <span className="font-medium text-lg cursor-pointer hover:text-berna-red transition-colors">Feminino</span>
        <span className="font-medium text-lg cursor-pointer hover:text-berna-red transition-colors">Masculino</span>
        <span className="font-medium text-lg cursor-pointer hover:text-berna-red transition-colors">Acessórios</span>
        <span className="font-medium text-lg cursor-pointer hover:text-berna-red transition-colors">Promoções</span>
        <span
          className={`font-medium text-lg cursor-pointer hover:text-berna-red transition-colors ${currentPage === 'about' ? 'text-berna-red' : ''}`}
          onClick={() => {
            setCurrentPage('about');
            setMobileMenuOpen(false);
          }}
        >
          Sobre
        </span>
      </div>
    </header>
  );
};

export default Header;