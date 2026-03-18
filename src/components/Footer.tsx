import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="inline-block mb-6 group">
              <div className="w-48 h-16 rounded-lg overflow-hidden flex items-center justify-center shadow-sm transform transition-transform group-hover:scale-105 bg-white">
                <img 
                  src="/logo_cozinhadaisa.jpg" 
                  alt="Logo Cozinha da Isa" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </a>
            <p className="text-stone-400 leading-relaxed mb-6">
              Marmitas caseiras congeladas que te proporcionam mais liberdade e conforto!
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/cozinhadaisameller/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#inicio" className="hover:text-red-500 transition-colors">Início</a></li>
              <li><a href="#cardapio" className="hover:text-red-500 transition-colors">Cardápio</a></li>
              <li><a href="#depoimentos" className="hover:text-red-500 transition-colors">Depoimentos</a></li>
              <li><a href="#faq" className="hover:text-red-500 transition-colors">Dúvidas Frequentes</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>R. Francisco Dias de Aro, 242 - Conj. Hab. Requiao<br/>Maringá, PR</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-500 shrink-0" />
                <a href="https://wa.me/5544998878047" target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
                  (44) 99887-8047
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-red-500 shrink-0" />
                <span>contato@cozinhadaisa.com.br</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Horário de Atendimento</h4>
            <ul className="space-y-4">
              <li className="flex justify-between border-b border-stone-800 pb-2">
                <span>Seg - Qui</span>
                <span className="text-white">11:00 - 15:00</span>
              </li>
              <li className="flex justify-between text-red-400">
                <span>Sex - Dom</span>
                <span>Fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <p className="flex items-center gap-2">
            &copy; {new Date().getFullYear()} Cozinha da Isa. Todos os direitos reservados.
            <a href="/login" className="opacity-10 hover:opacity-100 transition-opacity ml-2 pointer-events-auto" title="Área Restrita">Adm</a>
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
