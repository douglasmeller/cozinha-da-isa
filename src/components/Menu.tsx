import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { supabase } from '../lib/supabase';

export function Menu() {
  const [menuItems, setMenuItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const { data, error } = await supabase.from('meals').select('*');
        if (error) throw error;
        
        if (data && data.length > 0) {
          setMenuItems(data.map((m: any) => ({
            id: m.id,
            name: m.name || 'Prato Sem Nome',
            description: m.description,
            price: m.price || 'Consulte',
            image: m.image || 'https://picsum.photos/seed/food/600/400',
            popular: m.isBestSeller
          })));
        }
      } catch (error) {
        console.error('Erro ao buscar do Supabase, tentando local:', error);
        // Fallback para locastorage
        const savedMeals = localStorage.getItem('meals');
        if (savedMeals) {
          const parsed = JSON.parse(savedMeals);
          if (parsed && parsed.length > 0) {
            setMenuItems(parsed.map((m: any) => ({
              id: m.id,
              name: m.name || 'Prato Sem Nome',
              description: m.description,
              price: 'Consulte',
              image: m.image || 'https://picsum.photos/seed/food/600/400',
              popular: m.isBestSeller
            })));
          }
        }
      }
    };
    fetchMeals();
  }, []);

  return (
    <section id="cardapio" className="py-20 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-4">Nosso Cardápio</h2>
            <p className="text-stone-600 text-lg">Pratos preparados na hora, com ingredientes selecionados e aquele tempero de família.</p>
          </div>
          <a href="https://wa.me/5544998878047" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 border-2 border-red-600 text-red-600 font-semibold rounded-full hover:bg-red-600 hover:text-white transition-colors">
            Ver Cardápio Completo
          </a>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-[45vw] min-w-[160px] md:w-auto md:min-w-0 shrink-0 snap-start bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl hover:shadow-red-900/5 transition-all group flex flex-col"
            >
              <div className="relative h-32 md:h-64 overflow-hidden shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {item.popular && (
                  <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-red-600 text-white text-[10px] md:text-xs font-bold px-2 py-1 md:px-3 md:py-1.5 rounded-full uppercase tracking-wider">
                    Mais Pedido
                  </div>
                )}
              </div>
              <div className="p-4 md:p-6 flex flex-col flex-grow">
                <div className="flex flex-col md:flex-row justify-between items-start mb-2 md:mb-3 gap-1 md:gap-0">
                  <h3 className="text-sm md:text-xl font-bold text-stone-900 leading-tight">{item.name}</h3>
                  <span className="text-sm md:text-lg font-bold text-red-600 whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-stone-500 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 line-clamp-2 md:line-clamp-none flex-grow">{item.description}</p>
                <a href="https://wa.me/5544998878047" target="_blank" rel="noopener noreferrer" className="w-full py-2 md:py-3 text-xs md:text-base bg-stone-100 text-stone-800 font-semibold rounded-xl hover:bg-red-600 hover:text-white transition-colors mt-auto text-center block">
                  <span className="hidden md:inline">Adicionar ao Pedido</span>
                  <span className="md:hidden">Adicionar</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
