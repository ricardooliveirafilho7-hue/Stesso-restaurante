'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Utensils, 
  ChefHat, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  ChevronRight, 
  Star, 
  ShoppingBag,
  Menu as MenuIcon,
  X,
  ArrowRight
} from 'lucide-react';

// Menu Data
interface MenuItem {
  name: string;
  desc: string;
  price: string;
  tag?: string;
}

const MENU_CATEGORIES = [
  { id: 'parmegianas', name: 'Parmegianas', icon: '🥩' },
  { id: 'massas', name: 'Massas', icon: '🍝' },
  { id: 'variados', name: 'Pratos Variados', icon: '🍗' },
  { id: 'acompanhamentos', name: 'Acompanhamentos', icon: '🍟' },
  { id: 'sobremesas', name: 'Sobremesas', icon: '🍰' },
  { id: 'bebidas', name: 'Bebidas', icon: '🥤' },
];

const MENU_ITEMS: Record<string, MenuItem[]> = {
  parmegianas: [
    { name: 'Parmegiana de Carne', desc: 'Acompanha arroz branco e batata frita', price: '29,90', tag: 'Mais Pedido' },
    { name: 'Parmegiana de Frango', desc: 'Acompanha arroz branco e batata frita', price: '29,90' },
    { name: 'Parmegiana de Carne com Presunto e Queijo', desc: 'Acompanha arroz branco e batata frita', price: '32,90', tag: 'Especial' },
    { name: 'Parmegiana de Frango com Presunto e Queijo', desc: 'Acompanha arroz branco e batata frita', price: '32,90' },
  ],
  massas: [
    { name: 'Espaguete ao Molho Vermelho', desc: 'Massa artesanal com molho de tomate fresco', price: '19,90' },
    { name: 'Espaguete ao Molho Branco', desc: 'Massa artesanal com molho bechamel cremoso', price: '21,90' },
    { name: 'Espaguete à Bolonhesa', desc: 'Massa artesanal com molho de carne suculento', price: '22,90', tag: 'Clássico' },
    { name: 'Espaguete ao Molho Misto', desc: 'O melhor dos dois mundos: molho vermelho e branco', price: '23,90' },
  ],
  variados: [
    { name: 'Filé de Frango Grelhado', desc: 'Acompanha arroz, feijão e batata frita', price: '27,90' },
    { name: 'Bife Acebolado', desc: 'Acompanha arroz, feijão e batata frita', price: '27,90', tag: 'Destaque' },
    { name: 'Linguiça Acebolada', desc: 'Acompanha arroz, feijão e batata frita', price: '25,90' },
  ],
  acompanhamentos: [
    { name: 'Batata Frita', desc: 'Porção crocante e sequinha', price: '15,00' },
    { name: 'Arroz Branco', desc: 'Porção extra de arroz soltinho', price: '8,00' },
    { name: 'Feijão', desc: 'Porção extra de feijão temperado', price: '8,00' },
  ],
  sobremesas: [
    { name: 'Crepe de Chocolate', desc: 'Massa fina recheada com chocolate premium', price: '14,90' },
    { name: 'Crepe de Chocolate com Morango', desc: 'Massa fina com chocolate e morangos frescos', price: '16,90', tag: 'Favorito' },
  ],
  bebidas: [
    { name: 'Refrigerante Lata', desc: '350ml (Coca-Cola, Guaraná, etc.)', price: '6,00' },
    { name: 'Refrigerante 600ml', desc: 'Para dividir', price: '8,00' },
    { name: 'Suco Natural', desc: 'Frutas da estação selecionadas', price: '7,00' },
    { name: 'Água', desc: 'Mineral com ou sem gás', price: '4,00' },
  ],
};

export default function LandingPage() {
  const [activeCategory, setActiveCategory] = useState('parmegianas');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    
    // Only set activeCategory if it's a valid menu category
    if (MENU_ITEMS[id]) {
      setActiveCategory(id);
    }
    
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-red-100 selection:text-red-900">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-yellow-400 font-bold text-xl shadow-lg shadow-red-600/20">S</div>
            <span className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>Stesso <span className="text-red-600">Parmegiana</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Início', 'Cardápio', 'Sobre', 'Contato'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item === 'Cardápio' ? 'menu' : 'home')}
                className={`text-sm font-medium hover:text-red-600 transition-colors ${isScrolled ? 'text-neutral-600' : 'text-white/80'}`}
              >
                {item}
              </button>
            ))}
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-red-600/20 active:scale-95">
              Pedir Agora
            </button>
          </div>

          <button className="md:hidden text-neutral-900" onClick={() => setMobileMenuOpen(true)}>
            <MenuIcon className={isScrolled ? 'text-neutral-900' : 'text-white'} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-white p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-serif text-2xl font-bold">Stesso</span>
              <button onClick={() => setMobileMenuOpen(false)}><X className="w-8 h-8" /></button>
            </div>
            <div className="flex flex-col gap-8">
              {['Início', 'Cardápio', 'Sobre', 'Contato'].map((item) => (
                <button 
                  key={item} 
                  className="text-3xl font-serif text-left hover:text-red-600 transition-colors"
                  onClick={() => scrollToSection(item === 'Cardápio' ? 'menu' : 'home')}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="mt-auto">
              <button className="w-full bg-red-600 text-white py-4 rounded-2xl text-lg font-bold shadow-xl shadow-red-600/20">
                Pedir no WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/input_file_2.png" 
            alt="Restaurante Stesso" 
            fill 
            className="object-cover opacity-40 scale-105"
            priority
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/60 via-transparent to-neutral-900/90" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-red-600/10 border border-red-600/20 rounded-full text-yellow-500 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
              O Verdadeiro Sabor de Bebedouro
            </span>
            <h1 className="font-serif text-5xl md:text-8xl text-white font-bold mb-8 leading-[1.1] tracking-tight">
              Stesso <span className="text-red-600 italic">Parmegiana</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Molho cremoso, carne suculenta e qualidade incomparável. Transformamos o clássico em uma experiência gastronômica premium.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => scrollToSection('menu')}
                className="w-full sm:w-auto bg-white text-neutral-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-red-600 hover:text-white transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2"
              >
                Ver Cardápio <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto bg-transparent border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm active:scale-95">
                Pedir Agora
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </section>

      {/* Stats / Highlights */}
      <section className="py-20 bg-white border-b border-neutral-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: <ChefHat className="w-6 h-6 text-red-600" />, label: 'Chef Especialista', value: 'Receita Própria' },
              { icon: <Star className="w-6 h-6 text-red-600" />, label: 'Avaliação', value: '4.9/5 Estrelas' },
              { icon: <Clock className="w-6 h-6 text-red-600" />, label: 'Entrega Rápida', value: 'Média 35 min' },
              { icon: <ShoppingBag className="w-6 h-6 text-red-600" />, label: 'Pedidos', value: '+10k Realizados' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-2">
                  {stat.icon}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-400">{stat.label}</span>
                <span className="font-serif text-xl font-bold text-neutral-900">{stat.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-32 bg-[#FAFAFA] relative overflow-hidden">
        {/* Decorative Image */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
          <Image 
            src="/input_file_0.png" 
            alt="Background Deco" 
            fill 
            className="object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <span className="text-red-600 font-bold text-sm uppercase tracking-widest mb-4 block">Nosso Cardápio</span>
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-neutral-900 mb-6">Sabor que conquista na primeira garfada</h2>
              <p className="text-neutral-500 text-lg font-light">
                Utilizamos apenas ingredientes frescos e selecionados para garantir que cada prato seja memorável.
              </p>
            </div>
            
            {/* Category Filter Desktop */}
            <div className="hidden lg:flex bg-white p-1.5 rounded-full shadow-sm border border-neutral-100">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activeCategory === cat.id ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-neutral-400 hover:text-neutral-900'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Mobile (Horizontal Scroll) */}
          <div className="lg:hidden flex overflow-x-auto gap-3 pb-8 no-scrollbar -mx-6 px-6 mb-8">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-6 py-3 rounded-2xl text-sm font-bold transition-all border ${activeCategory === cat.id ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-white border-neutral-100 text-neutral-500'}`}
              >
                <span className="mr-2">{cat.icon}</span> {cat.name}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <motion.div 
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {(MENU_ITEMS[activeCategory] || []).map((item, idx) => (
              <div 
                key={idx} 
                className="group bg-white p-6 md:p-8 rounded-[2rem] border border-neutral-100 shadow-sm hover:shadow-xl hover:shadow-neutral-200/50 transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-neutral-900 group-hover:text-red-700 transition-colors">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="px-3 py-1 bg-red-50 text-red-700 text-[10px] font-bold uppercase tracking-widest rounded-full border border-red-100">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-neutral-400 text-sm md:text-base font-light mb-8 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-neutral-50">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-neutral-300">Preço</span>
                    <span className="text-2xl font-bold text-neutral-900">
                      <span className="text-sm font-medium mr-1">R$</span>{item.price}
                    </span>
                  </div>
                  <button className="w-12 h-12 bg-neutral-900 text-white rounded-2xl flex items-center justify-center group-hover:bg-red-600 transition-all active:scale-90 shadow-lg shadow-neutral-900/10 group-hover:shadow-red-600/20">
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="relative rounded-[3rem] overflow-hidden bg-neutral-900 p-12 md:p-24 text-center">
            <div className="absolute inset-0 z-0">
              <Image 
                src="/input_file_1.png" 
                alt="CTA Background" 
                fill 
                className="object-cover opacity-20"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/80 to-neutral-900" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-serif text-4xl md:text-6xl text-white font-bold mb-8 leading-tight">
                Peça agora e experimente o melhor da parmegiana da cidade
              </h2>
              <p className="text-white/60 text-lg mb-12 font-light">
                Entregamos em toda Bebedouro com rapidez e cuidado. Seu prato favorito a um clique de distância.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-full font-bold text-xl transition-all shadow-2xl shadow-red-600/30 active:scale-95 flex items-center justify-center gap-3">
                  <Phone className="w-6 h-6" /> WhatsApp
                </button>
                <button className="w-full sm:w-auto bg-white text-neutral-900 px-12 py-5 rounded-full font-bold text-xl hover:bg-neutral-100 transition-all active:scale-95">
                  Pedido Online
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FAFAFA] py-20 border-t border-neutral-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl">S</div>
                <span className="font-serif text-2xl font-bold tracking-tight">Stesso <span className="text-red-600">Parmegiana</span></span>
              </div>
              <p className="text-neutral-400 max-w-sm mb-8 font-light leading-relaxed">
                Especialistas em parmegianas e massas artesanais. Qualidade premium e sabor autêntico em cada detalhe.
              </p>
              <div className="flex gap-4">
                {[Instagram, Phone, MapPin].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 hover:border-red-600 hover:text-red-600 transition-all">
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-neutral-900">Horários</h4>
              <ul className="space-y-4 text-neutral-400 font-light">
                <li className="flex justify-between"><span>Segunda - Sexta</span> <span className="text-neutral-900 font-medium">11:00 - 22:00</span></li>
                <li className="flex justify-between"><span>Sábado</span> <span className="text-neutral-900 font-medium">11:00 - 23:00</span></li>
                <li className="flex justify-between"><span>Domingo</span> <span className="text-neutral-900 font-medium">11:00 - 16:00</span></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-neutral-900">Localização</h4>
              <p className="text-neutral-400 font-light leading-relaxed">
                Rua Principal, 123<br />
                Centro, Bebedouro - SP<br />
                CEP: 14700-000
              </p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-300 text-xs uppercase tracking-widest font-bold">
              © 2026 Stesso Parmegiana. Todos os direitos reservados.
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-neutral-300">
              <button className="hover:text-neutral-900 transition-colors">Privacidade</button>
              <button className="hover:text-neutral-900 transition-colors">Termos</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Order Button Mobile */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-red-600/40 flex items-center justify-center gap-3 active:scale-95 transition-transform">
          <ShoppingBag className="w-6 h-6" /> Pedir Agora
        </button>
      </div>
    </div>
  );
}
