import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Vocês entregam em toda a cidade?',
    answer: 'Fazemos entregas em Maringá e Sarandi!.',
  },
  {
    question: 'Como funciona a entrega?',
    answer: 'Entregas sempre: segunda, terça, quarta e quinta (noite), e sábado (manhã). ',
  },
  {
    question: 'Aceitam vale-refeição?',
    answer: 'Sim! Aceitamos os principais vales-refeição do mercado (Alelo, Ticket, Sodexo, VR), além de cartões de crédito, débito e Pix.',
  },
  {
    question: 'Posso fazer alterações nos pratos?',
    answer: 'Sim! Trabalhamos com marmitas personalizadas (valor varia de acordo com o seu pedido)',
  },
  {
    question: 'Vocês fazem eventos ou encomendas grandes?',
    answer: 'Sim! Trabalhamos com encomendas para eventos, aniversários e confraternizações. Pedimos que entre em contato com pelo menos 48h de antecedência pelo WhatsApp.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-4">Dúvidas Frequentes</h2>
          <p className="text-stone-600 text-lg">Tudo o que você precisa saber antes de fazer seu pedido.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-stone-200 rounded-2xl overflow-hidden bg-[#FFFDF9]"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-lg text-stone-900">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-red-600 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-stone-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center bg-red-50 rounded-3xl p-8 border border-red-100">
          <h3 className="text-xl font-bold text-stone-900 mb-2">Ainda tem dúvidas?</h3>
          <p className="text-stone-600 mb-6">Nossa equipe está pronta para te atender no WhatsApp.</p>
          <a href="https://wa.me/5544998878047" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-colors">
            Falar com Atendente
          </a>
        </div>
      </div>
    </section>
  );
}
