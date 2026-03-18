import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Mikaela',
    role: 'Cliente frequente',
    content: 'A melhor lasanha que já comi na vida! Lembra muito a comida da minha avó. O molho é incrivelmente fresco e a entrega foi super rápida.',
    avatar: 'https://picsum.photos/seed/mariana/150/150',
    rating: 5,
  },
  {
    id: 2,
    name: 'Alícia',
    role: 'Cliente',
    content: 'Delícia',
    avatar: 'https://picsum.photos/seed/carlos/150/150',
    rating: 5,
  },
  {
    id: 3,
    name: 'Antonio',
    role: 'Cliente',
    content: 'A torta de frango é simplesmente divina. Doce na medida certa. O atendimento pelo WhatsApp também foi muito atencioso.',
    avatar: 'https://picsum.photos/seed/fernanda/150/150',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-red-600 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <svg className="absolute -top-24 -left-24 w-96 h-96 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C10.5 2 9.5 3 9.5 3C9.5 3 8 2.5 6.5 3.5C5 4.5 4 6.5 4 9C4 13.5 7.5 18 12 18C16.5 18 20 13.5 20 9C20 6.5 19 4.5 17.5 3.5C16 2.5 14.5 3 14.5 3C14.5 3 13.5 2 12 2Z" />
        </svg>
        <svg className="absolute -bottom-24 -right-24 w-96 h-96 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C10.5 2 9.5 3 9.5 3C9.5 3 8 2.5 6.5 3.5C5 4.5 4 6.5 4 9C4 13.5 7.5 18 12 18C16.5 18 20 13.5 20 9C20 6.5 19 4.5 17.5 3.5C16 2.5 14.5 3 14.5 3C14.5 3 13.5 2 12 2Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">O que dizem nossos clientes</h2>
          <p className="text-red-100 text-lg">A satisfação de quem prova nossos pratos é o nosso maior orgulho.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
              <Quote className="w-10 h-10 text-red-300 mb-6 opacity-50" />
              <p className="text-lg leading-relaxed mb-8">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-lg">{testimonial.name}</h4>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
