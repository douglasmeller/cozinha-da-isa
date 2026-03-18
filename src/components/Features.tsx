import { Heart, Clock, Leaf, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Feito com Amor',
    description: 'Receitas de família preparadas com dedicação e carinho em cada detalhe.',
  },
  {
    icon: Leaf,
    title: 'Ingredientes Frescos',
    description: 'Selecionamos os melhores ingredientes diariamente para garantir o sabor.',
  },
  {
    icon: Clock,
    title: 'Entrega Marcada',
    description: 'Sua comida chega congelada, bem embalada, e pronta para ser armazenada na sua geladeira ou freezer.',
  },
  {
    icon: ShieldCheck,
    title: 'Qualidade Garantida',
    description: 'Higiene e segurança alimentar em primeiro lugar na nossa cozinha.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">Por que escolher a Cozinha da Isa?</h2>
          <p className="text-stone-600 text-lg">Nosso compromisso é entregar não apenas comida, mas uma experiência gastronômica que lembre o conforto de casa.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 rounded-3xl bg-[#FFFDF9] border border-stone-100 hover:shadow-lg hover:shadow-red-900/5 transition-all group">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{feature.title}</h3>
              <p className="text-stone-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
