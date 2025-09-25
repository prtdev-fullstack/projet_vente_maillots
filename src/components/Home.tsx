import React, { useEffect, useState } from 'react';
import { Star, Truck, Shield, Headphones, ArrowRight, Award, Users, TrendingUp, Play, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import { Product } from '../types';

interface HomeProps {
  onNavigate: (page: string, productId?: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const bestSellers = products.filter(product => product.rating >= 4.7).slice(0, 3);

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const ProductCard: React.FC<{ product: Product; index: number }> = ({ product, index }) => (
    <div 
      className={`group bg-white rounded-2xl shadow-lg hover-lift cursor-pointer overflow-hidden ${
        isLoaded ? 'animate-scale-in' : 'opacity-0'
      }`}
      onClick={() => onNavigate('product', product.id)}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.originalPrice && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </div>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="font-bold text-gray-900 mb-2 text-lg group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3">{product.team}</p>
        
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400 mr-2">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
            ))}
          </div>
          <span className="text-gray-600 text-sm">({product.reviews})</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">{product.price}€</span>
            {product.originalPrice && (
              <span className="text-lg text-gray-500 line-through">{product.originalPrice}€</span>
            )}
          </div>
          <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );

  const FeatureCard: React.FC<{ icon: any; title: string; desc: string; index: number }> = ({ icon: Icon, title, desc, index }) => (
    <div 
      className={`text-center group hover-scale ${
        isLoaded ? 'animate-fade-in' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="bg-gradient-to-br from-blue-50 to-green-50 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-blue-100 group-hover:to-green-100 transition-all duration-300">
        <Icon className="w-10 h-10 text-blue-600 group-hover:text-green-600 transition-colors" />
      </div>
      <h3 className="font-bold text-gray-900 mb-3 text-lg">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{desc}</p>
    </div>
  );

  const testimonials = [
    { name: "Marie L.", text: "Qualité exceptionnelle ! Mon maillot PSG est parfait.", rating: 5 },
    { name: "Thomas R.", text: "Livraison ultra rapide et service client au top !", rating: 5 },
    { name: "Sophie M.", text: "Authentique à 100%, je recommande vivement.", rating: 5 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-green-800 text-white overflow-hidden flex items-center">
        {/* Simple Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-gentle-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/15 rounded-full blur-3xl animate-gentle-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-24 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className={`space-y-8 ${isLoaded ? 'animate-slide-in' : 'opacity-0'}`}>
              <div className="inline-flex items-center glass-effect rounded-full px-6 py-3">
                <span className="text-lg font-semibold">Collection Premium 2024</span>
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-gradient animate-gradient">Maillots</span>
                <span className="block text-white">Authentiques</span>
              </h1>
              
              <p className="text-xl text-blue-100 leading-relaxed max-w-2xl">
                Découvrez notre collection exclusive de maillots officiels des plus grands clubs et équipes nationales.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <button
                  onClick={() => onNavigate('catalog')}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 flex items-center justify-center hover-lift"
                >
                  Découvrir la Collection
                  <ArrowRight className="ml-3 w-5 h-5" />
                </button>
                
                <button className="glass-effect border border-white/30 text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300">
                  <Play className="mr-3 w-5 h-5 inline" />
                  Voir la Vidéo
                </button>
              </div>

              {/* Simple Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">50K+</div>
                  <div className="text-blue-200">Clients satisfaits</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">100%</div>
                  <div className="text-blue-200">Authentiques</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">4.9/5</div>
                  <div className="text-blue-200">Note moyenne</div>
                </div>
              </div>
            </div>

            <div className={`relative ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '300ms' }}>
              <div className="relative group">
                <img
                  src="https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg"
                  alt="Collection de maillots premium"
                  className="w-full rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-white/70" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`text-center mb-16 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi nous choisir ?</h2>
            <p className="text-xl text-gray-600">Une expérience d'achat exceptionnelle</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <FeatureCard 
              icon={Truck} 
              title="Livraison Express" 
              desc="Expédition sous 24h partout en France avec suivi en temps réel" 
              index={0}
            />
            <FeatureCard 
              icon={Shield} 
              title="100% Authentiques" 
              desc="Tous nos maillots sont certifiés officiels avec garantie d'authenticité" 
              index={1}
            />
            <FeatureCard 
              icon={Headphones} 
              title="Support Premium" 
              desc="Équipe dédiée disponible 7j/7 pour vous accompagner" 
              index={2}
            />
            <FeatureCard 
              icon={Star} 
              title="Satisfaction Garantie" 
              desc="Retours gratuits sous 30 jours, remboursement intégral" 
              index={3}
            />
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className={`text-center mb-16 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="inline-flex items-center bg-gradient-to-r from-blue-600 to-green-500 text-white px-6 py-3 rounded-full text-lg font-semibold mb-6">
              <TrendingUp className="w-5 h-5 mr-2" />
              Best-sellers
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meilleures Ventes</h2>
            <p className="text-xl text-gray-600">Les maillots les plus appréciés par nos clients</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bestSellers.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-green-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className={`mb-12 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold mb-4">Ce que disent nos clients</h2>
            <p className="text-xl text-blue-100">Plus de 50 000 clients satisfaits nous font confiance</p>
          </div>
          
          <div className="relative h-40 mb-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === activeTestimonial ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="glass-effect rounded-2xl p-8">
                  <div className="flex justify-center mb-4">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-xl text-white mb-4 italic">"{testimonial.text}"</p>
                  <p className="text-blue-200 font-semibold">— {testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-gradient-to-r from-slate-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className={`mb-8 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
            <h2 className="text-4xl font-bold mb-4">Restez dans le Game</h2>
            <p className="text-xl text-blue-100 leading-relaxed">
              Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives et les dernières nouveautés
            </p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:ring-4 focus:ring-white/20 focus:outline-none transition-all duration-300 text-lg"
              />
              <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover-lift text-lg">
                S'inscrire
              </button>
            </div>
            
            <p className="text-blue-200 flex items-center justify-center">
              🎁 Recevez <span className="font-bold text-green-300 mx-2">10% de réduction</span> sur votre première commande
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;