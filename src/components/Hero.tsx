import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-red-50 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-orange-50 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-700 font-medium text-sm mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>A melhor marmita congelada da região</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-stone-900 tracking-tight leading-[1.1] mb-6">
              Marmitas congeladas, <br/>
              <span className="text-red-600">feitas com amor.</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-lg">
              Ingredientes frescos, receitas de família e muito carinho em cada prato. 
              Experimente a verdadeira comida afetiva que abraça o estômago e a alma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#cardapio"
                className="inline-flex justify-center items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/30 text-lg"
              >
                Ver Cardápio
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/5544998878047"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 bg-white text-stone-800 border border-stone-200 px-8 py-4 rounded-full font-semibold hover:bg-stone-50 transition-colors text-lg"
              >
                Fazer Pedido
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm text-stone-500 font-medium">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://picsum.photos/seed/person${i}/100/100`}
                    alt="Cliente"
                    className="w-10 h-10 rounded-full border-2 border-[#FFFDF9] object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p>Mais de <strong className="text-stone-800">2.000</strong> clientes satisfeitos</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-red-900/10 aspect-square lg:aspect-[4/3]">
              <img
                src="https://picsum.photos/seed/pasta/1200/900"
                alt="Prato delicioso"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-900">Prato do Dia</p>
                    <p className="text-xs text-stone-500 font-medium">Macarronada da Isa</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
