import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-berna-red rounded-full flex items-center justify-center text-white font-bold text-xl">B</div>
              <span className="text-2xl font-bold">Berná</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Vestuário e acessórios com estilo urbano autêntico. Moda masculina e feminina que expressa sua personalidade única.
            </p>
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-berna-red rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition">
                <Facebook size={18} />
              </div>
              <div className="w-10 h-10 bg-berna-red rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition">
                <Instagram size={18} />
              </div>
              <div className="w-10 h-10 bg-berna-red rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition">
                <Twitter size={18} />
              </div>
              <div className="w-10 h-10 bg-berna-red rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition">
                <Youtube size={18} />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-6">Categorias</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-berna-red cursor-pointer transition">Feminino</li>
              <li className="hover:text-berna-red cursor-pointer transition">Masculino</li>
              <li className="hover:text-berna-red cursor-pointer transition">Acessórios</li>
              <li className="hover:text-berna-red cursor-pointer transition">Calçados</li>
              <li className="hover:text-berna-red cursor-pointer transition">Promoções</li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold text-lg mb-6">Ajuda</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-berna-red cursor-pointer transition">Central de Ajuda</li>
              <li className="hover:text-berna-red cursor-pointer transition">Política de Troca</li>
              <li className="hover:text-berna-red cursor-pointer transition">Frete e Entrega</li>
              <li className="hover:text-berna-red cursor-pointer transition">Guia de Tamanhos</li>
              <li className="hover:text-berna-red cursor-pointer transition">Contato</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contato</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-berna-red" />
                <span>(19) 9 9277-9032</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-berna-red" />
                <span>contato@berna.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-berna-red mt-1" />
                <span>Itapira - SP<br />Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© 2024 Berná. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-white">Política de Privacidade</span>
            <span className="cursor-pointer hover:text-white">Termos de Uso</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;