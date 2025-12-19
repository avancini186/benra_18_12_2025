import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import { TEAM, TIMELINE, VALUES } from '../constants';

const About: React.FC = () => {
  return (
    <main>
      {/* Hero Header */}
      <section className="relative h-[400px] w-full bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80"
            alt="About Hero - Team Working"
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="container mx-auto px-4 h-full relative z-10 flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Nossa História</h1>
          <p className="text-gray-300 max-w-2xl text-lg mb-8">
            Desde 2020, a Berná revoluciona o streetwear brasileiro com autenticidade, qualidade e design inovador.
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <span className="flex items-center gap-2"><div className="w-1 h-1 bg-berna-red rounded-full"></div> Fundada em 2020</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 bg-berna-red rounded-full"></div> São Paulo, Brasil</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 bg-berna-red rounded-full"></div> +50 mil clientes</span>
          </div>
        </div>
      </section>

      {/* Essence Section */}
      <section className="py-16 md:py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-2 text-gray-900">A Essência do</h2>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-berna-red">Streetwear Brasileiro</h2>

              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  A Berná nasceu da paixão pela cultura urbana e do desejo de criar uma marca que representasse a autenticidade do streetwear brasileiro. Fundada em 2020 em São Paulo, começamos como um pequeno projeto entre amigos apaixonados por moda e arte urbana.
                </p>
                <p>
                  Nosso nome, "Berná", representa a gíria urbana que significa "de qualidade", "autêntico" - valores que carregamos em cada peça que criamos. Acreditamos que o streetwear vai além da moda: é uma forma de expressão, identidade e pertencimento.
                </p>
                <p>
                  Hoje, somos uma marca reconhecida nacionalmente, com mais de 50 mil clientes satisfeitos e presença em todo o Brasil.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-8 mt-12 border-t pt-8">
                <div>
                  <h4 className="text-3xl font-bold text-berna-red">50K+</h4>
                  <p className="text-xs text-gray-500 mt-1">Clientes Satisfeitos</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-berna-red">500+</h4>
                  <p className="text-xs text-gray-500 mt-1">Produtos Lançados</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-berna-red">4</h4>
                  <p className="text-xs text-gray-500 mt-1">Anos de História</p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80" alt="Urban Style Portrait" className="w-full h-auto" />
                {/* Decorative Circle */}
                <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-berna-red rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white shadow-xl">
                  B
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Nossos <span className="text-berna-red">Valores</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Os pilares que guiam cada decisão, cada design e cada interação que temos com nossa comunidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {VALUES.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${value.color}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Nossa <span className="text-berna-red">Jornada</span></h2>
            <p className="text-gray-600">Cada marco importante que nos trouxe até aqui.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 hidden md:block"></div>
            <div className="absolute left-[20px] top-0 bottom-0 w-0.5 bg-gray-200 md:hidden"></div>

            <div className="space-y-16">
              {TIMELINE.map((event, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className="relative flex items-center justify-center md:justify-between">

                    {/* Desktop Center Line Dot */}
                    <div className="absolute left-[20px] md:left-1/2 w-10 h-10 md:w-14 md:h-14 bg-berna-red rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-bold text-xs md:text-sm z-20 -translate-x-1/2 shadow-red-500/20">
                      {event.year}
                    </div>

                    {/* Left Side (Odd Items) */}
                    <div className={`w-full md:w-1/2 md:pr-16 pl-12 md:pl-0 ${!isEven ? 'block' : 'hidden md:block md:invisible'}`}>
                      {!isEven && (
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row items-center gap-6 group">
                          <div className="w-full md:w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                            <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="text-left">
                            <h3 className="text-xl font-bold mb-2 text-gray-900">{event.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right Side (Even Items) */}
                    <div className={`w-full md:w-1/2 md:pl-16 pl-12 md:pl-0 mt-8 md:mt-0 ${isEven ? 'block' : 'hidden md:block md:invisible'}`}>
                      {isEven && (
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row items-center gap-6 group text-left md:text-right">
                          {/* Mobile Image Order */}
                          <div className="w-full md:w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 md:hidden">
                            <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>

                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-2 text-gray-900">{event.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{event.description}</p>
                          </div>

                          {/* Desktop Image Order */}
                          <div className="hidden md:block w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                            <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Nosso <span className="text-berna-red">Time</span></h2>
            <p className="text-gray-600">As pessoas apaixonadas que fazem a Berná acontecer.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map(member => (
              <div key={member.id} className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all overflow-hidden group">
                <div className="h-64 overflow-hidden bg-gray-200">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-1">{member.name}</h3>
                  <span className="text-berna-red text-xs font-bold uppercase tracking-wide mb-3 block">{member.role}</span>
                  <p className="text-gray-500 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Join Us Call to Action */}
          <div className="mt-16 bg-white rounded-2xl p-10 shadow-sm border border-gray-100 text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-3">Faça Parte do Nosso Time</h3>
            <p className="text-gray-500 mb-8 max-w-xl mx-auto text-sm">Estamos sempre em busca de talentos apaixonados por moda e cultura urbana. Venha construir o futuro do streetwear brasileiro conosco.</p>
            <button className="bg-berna-red text-white px-8 py-3 rounded font-bold hover:bg-red-700 transition flex items-center gap-2 mx-auto">
              <Mail size={18} />
              Ver Vagas Abertas
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Fale <span className="text-berna-red">Conosco</span></h2>
            <p className="text-gray-600">Estamos sempre prontos para ouvir você.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">

            {/* Contact Info */}
            <div className="lg:w-1/3 space-y-6">
              <h3 className="text-xl font-bold mb-6">Informações de Contato</h3>

              <div className="bg-gray-50 p-6 rounded-lg flex items-start gap-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-berna-red flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Nosso Endereço</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">Rua Augusta, 1234 - Consolação<br />São Paulo, SP - 01304-001</p>
                  <a href="#" className="text-berna-red text-xs font-bold mt-2 flex items-center gap-1 hover:underline">Ver no Mapa <ArrowRight size={10} /></a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg flex items-start gap-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-berna-red flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Telefone</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">(11) 3456-7890<br />Segunda à Sexta: 9h às 18h</p>
                  <a href="#" className="text-berna-red text-xs font-bold mt-2 flex items-center gap-1 hover:underline">Ligar Agora <ArrowRight size={10} /></a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg flex items-start gap-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-berna-red flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">E-mail</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">contato@berna.com.br<br />suporte@berna.com.br</p>
                  <a href="#" className="text-berna-red text-xs font-bold mt-2 flex items-center gap-1 hover:underline">Enviar E-mail <ArrowRight size={10} /></a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg flex items-start gap-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-berna-red flex-shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1">Horário de Atendimento</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">Segunda à Sexta: 9h às 18h<br />Sábado: 9h às 14h</p>
                  <a href="#" className="text-berna-red text-xs font-bold mt-2 flex items-center gap-1 hover:underline">Agendar Visita <ArrowRight size={10} /></a>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="font-bold text-gray-900 text-sm mb-4">Nossas Redes Sociais</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100 transition">
                    <div className="w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center"><ExternalLink size={14} /></div>
                    <div><p className="font-bold text-xs">Instagram</p><p className="text-[10px] text-gray-500">125k seguidores</p></div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100 transition">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center"><ExternalLink size={14} /></div>
                    <div><p className="font-bold text-xs">Facebook</p><p className="text-[10px] text-gray-500">89k seguidores</p></div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100 transition">
                    <div className="w-8 h-8 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center"><ExternalLink size={14} /></div>
                    <div><p className="font-bold text-xs">Twitter</p><p className="text-[10px] text-gray-500">45k seguidores</p></div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded cursor-pointer hover:bg-gray-100 transition">
                    <div className="w-8 h-8 bg-black/10 text-black rounded-full flex items-center justify-center"><ExternalLink size={14} /></div>
                    <div><p className="font-bold text-xs">TikTok</p><p className="text-[10px] text-gray-500">78k seguidores</p></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Section */}
            <div className="lg:w-2/3">
              <h3 className="text-xl font-bold mb-6">Nossa Loja</h3>
              <div className="bg-gray-100 rounded-xl overflow-hidden h-full min-h-[500px] relative group">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" alt="Map View City" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />

                {/* Fake Map UI overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="bg-white p-4 rounded shadow-lg flex flex-col items-center gap-2">
                    <MapPin className="text-berna-red w-8 h-8" fill="currentColor" />
                    <span className="font-bold text-sm">Berná Flagship Store</span>
                  </div>
                </div>

                {/* Overlay Card */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-8 rounded-lg shadow-xl max-w-md">
                  <h4 className="font-bold text-gray-900 mb-4">Por que visitar nossa loja?</h4>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">✓</div>
                      Experimente as peças antes de comprar
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">✓</div>
                      Atendimento personalizado
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">✓</div>
                      Lançamentos exclusivos
                    </li>
                    <li className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">✓</div>
                      Ambiente inspirador
                    </li>
                  </ul>
                  <button className="w-full bg-berna-red text-white py-3 rounded font-bold hover:bg-red-700 transition flex items-center justify-center gap-2">
                    <MapPin size={18} /> Como Chegar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;