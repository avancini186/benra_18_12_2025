import React from 'react';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';

const Home: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[400px] sm:h-[500px] w-full bg-gray-900 overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80"
            alt="Urban Clothing Store"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 py-20 sm:py-0 h-full relative z-10 flex flex-col justify-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-berna-red rounded-full flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-lg">B</div>
              <span className="text-white text-3xl sm:text-4xl font-bold">Berná</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
              Vestuário e <br />
              <span className="text-berna-red">Acessórios</span>
            </h1>

            <p className="text-gray-300 text-base sm:text-lg mb-8 max-w-lg leading-relaxed">
              Moda masculina e feminina com estilo urbano autêntico. Descubra nossa coleção de roupas e acessórios que combinam qualidade, conforto e design moderno.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="w-full sm:w-auto bg-berna-red text-white px-8 py-3 rounded font-bold hover:bg-red-700 transition">
                Ver Coleção
              </button>
              <button className="w-full sm:w-auto border-2 border-white text-white px-8 py-3 rounded font-bold hover:bg-white hover:text-black transition">
                Ofertas Especiais
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-10 md:py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Nossas Categorias</h2>
            <p className="text-gray-600">Explore nossa seleção de roupas e acessórios para todos os estilos</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Category 1 */}
            <div className="group relative h-[300px] md:h-[400px] rounded-xl overflow-hidden cursor-pointer">
              <img src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=800&q=80" alt="Feminino" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
              <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
                <h3 className="text-white text-2xl font-bold mb-2">Feminino</h3>
                <p className="text-gray-300 text-sm mb-6 hidden sm:block">Estilo e elegância para ela</p>
                <button className="w-full bg-berna-red text-white py-3 rounded font-bold hover:bg-red-700 transition">
                  Explorar
                </button>
              </div>
            </div>

            {/* Category 2 */}
            <div className="group relative h-[300px] md:h-[400px] rounded-xl overflow-hidden cursor-pointer">
              <img src="https://images.unsplash.com/photo-1488161628813-99c974c77d47?auto=format&fit=crop&w=800&q=80" alt="Masculino" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
              <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
                <h3 className="text-white text-2xl font-bold mb-2">Masculino</h3>
                <p className="text-gray-300 text-sm mb-6 hidden sm:block">Moda urbana para ele</p>
                <button className="w-full bg-berna-red text-white py-3 rounded font-bold hover:bg-red-700 transition">
                  Explorar
                </button>
              </div>
            </div>

            {/* Category 3 */}
            <div className="group relative h-[300px] md:h-[400px] rounded-xl overflow-hidden cursor-pointer">
              <img src="https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?auto=format&fit=crop&w=800&q=80" alt="Acessórios" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
              <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
                <h3 className="text-white text-2xl font-bold mb-2">Acessórios</h3>
                <p className="text-gray-300 text-sm mb-6 hidden sm:block">Complete seu visual</p>
                <button className="w-full bg-berna-red text-white py-3 rounded font-bold hover:bg-red-700 transition">
                  Explorar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-10 md:py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Produtos em Destaque</h2>
            <p className="text-gray-600">Confira nossa seleção especial com as melhores peças da temporada</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-berna-red text-white px-10 py-3 rounded font-bold hover:bg-red-700 transition shadow-lg shadow-red-500/30">
              Ver Todos os Produtos
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 md:py-16 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&w=1920&q=80"
            alt="Background Texture"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-berna-red rounded-full flex items-center justify-center text-white font-bold text-3xl mb-6 shadow-xl">B</div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">Newsletter Berná</h2>
          <p className="text-gray-300 max-w-xl text-lg mb-10">
            Seja o primeiro a saber sobre novos lançamentos, promoções exclusivas e tendências da moda urbana.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 bg-white text-gray-900 px-6 py-3 rounded outline-none focus:ring-2 focus:ring-berna-red"
            />
            <button className="bg-berna-red text-white px-8 py-3 rounded font-bold hover:bg-red-700 transition">
              Inscrever-se
            </button>
          </div>

          <p className="text-gray-500 text-xs mt-4">* Não enviamos spam. Cancele a qualquer momento.</p>
        </div>
      </section>
    </main>
  );
};

export default Home;