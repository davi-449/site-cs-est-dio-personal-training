import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Activity, 
  Calendar, 
  ArrowRight, 
  Star, 
  CheckCircle2, 
  Menu, 
  X 
} from 'lucide-react';

export default function App() {
  // Uso de React.useState explicitamente para ler a importação de React exigida pelo compilador e pelo briefing
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // CTA Link para o WhatsApp do cliente
  const whatsappUrl = "https://wa.me/5511983692572";

  // Queries de Imagens Reais de Alta Qualidade conforme regra (/images/img_1.png)
  const heroImage = "/images/img_2.jpg";
  const trainingImage = "/images/img_3.jpg";
  const bioImage = "/images/img_4.jpg";
  const interiorImage = "/images/img_5.jpg";

  return (
    <div className="relative min-h-screen bg-carbono text-gray-200 overflow-x-hidden selection:bg-gold-800 selection:text-carbono">
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gold-800/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[60%] h-[60%] bg-gold-800/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[40%] left-[20%] w-[40%] h-[40%] bg-scientific/5 rounded-full blur-[150px] pointer-events-none" />

      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-carbono/70 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo Premium */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-display font-bold text-2xl tracking-wider text-white">
              CS <span className="text-gold-800">ESTÚDIO</span>
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-scientific animate-pulse" />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-wide font-medium text-gray-400">
            <a href="#diferenciais" className="hover:text-gold-800 transition">Por que Nós</a>
            <a href="#metodo" className="hover:text-gold-800 transition">Metodologia</a>
            <a href="#localizacao" className="hover:text-gold-800 transition">Onde Estamos</a>
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-2 bg-gradient-to-r from-gold-800 to-gold-700 hover:from-gold-700 hover:to-gold-800 text-carbono font-bold px-5 py-2.5 rounded-full shadow-lg shadow-gold-800/20 active:scale-95 transition"
            >
              Falar com Personal
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-0 right-0 z-40 bg-onyx/95 backdrop-blur-xl border-b border-white/10 px-6 py-8 flex flex-col gap-6 md:hidden"
          >
            <a 
              href="#diferenciais" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-gold-800 transition"
            >
              Por que Nós
            </a>
            <a 
              href="#metodo" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-gold-800 transition"
            >
              Metodologia
            </a>
            <a 
              href="#localizacao" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-gray-300 hover:text-gold-800 transition"
            >
              Onde Estamos
            </a>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-gold-800 hover:bg-gold-700 text-carbono font-bold py-3 rounded-xl transition"
            >
              Agendar no WhatsApp
              <Phone className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>


      {/* --- HERO SECTION (100vh COMPACT) --- */}
      <section className="relative w-screen h-screen min-h-[600px] lg:min-h-[750px] flex items-center justify-center pt-20 px-6 lg:px-16 overflow-hidden">
        <div className="max-w-7xl w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-6 lg:py-10">
          
          {/* Coluna Esquerda - Texto */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col justify-center text-left"
          >
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-5">
              <span className="w-2 h-2 rounded-full bg-gold-800 animate-ping" />
              <span className="text-xs font-display tracking-widest text-gold-800 font-bold uppercase">
                Estúdio 100% Exclusivo
              </span>
            </div>

            {/* H1 - Citação obrigatória de Rua e Cidade, limitado a text-4xl em mobile e text-5xl em desktop */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight tracking-tight mb-5">
              O único Estúdio de Personal Training na <span className="text-gold-800">Rua Lourdes</span> que entrega Padrão Científico em <span className="text-gold-800">São Caetano do Sul</span>.
            </h1>

            {/* Subtítulo */}
            <p className="font-sans text-gray-400 text-base lg:text-lg leading-relaxed mb-8 max-w-xl">
              Esqueça academias lotadas e treinos genéricos. Conquiste sua melhor versão física com acompanhamento 1-on-1 de elite, privacidade absoluta e planejamento baseado em ciência.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gold-800 text-carbono font-bold px-8 py-4 rounded-xl shadow-lg shadow-gold-800/10 hover:shadow-gold-800/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 animate-pulse-glow"
              >
                <span>Agendar Sessão VIP Inicial</span>
                <ArrowRight className="w-5 h-5 text-carbono" />
              </a>
              <a 
                href="#diferenciais"
                className="w-full sm:w-auto flex items-center justify-center gap-2 text-gray-300 hover:text-white border border-white/10 hover:border-white/30 bg-white/5 backdrop-blur px-8 py-4 rounded-xl transition"
              >
                Conhecer Diferenciais
              </a>
            </div>
          </motion.div>

          {/* Coluna Direita - Imagem e Glassmorphism Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] lg:h-[80%] flex items-center justify-center"
          >
            {/* Moldura da Imagem Real de Alta Qualidade */}
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-onyx">
              <img 
                src={heroImage} 
                alt="CS Estúdio Personal Training Premium Gym Interior"
                className="w-full h-full object-cover brightness-[0.7] contrast-[1.05] transition-transform duration-700 hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbono/90 via-transparent to-transparent" />
            </div>

            {/* FATOR UAU: Glassmorphism Review Card (Apple Style) */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-md glass-panel p-5 rounded-2xl flex items-center gap-4 border border-white/10 shadow-glass-premium"
            >
              {/* Google Icon/Logo Simulado */}
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-display font-bold text-xl">G</span>
              </div>

              {/* Informações de Avaliação do Google Maps */}
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                  <span className="ml-1.5 font-display font-bold text-white text-sm">5.0</span>
                </div>
                <p className="text-xs text-gray-400 font-sans">
                  Baseado em <span className="text-white font-semibold">21 avaliações</span> reais no Google Maps.
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-scientific font-medium font-sans">
                  <CheckCircle2 className="w-3 h-3 text-scientific" />
                  Local Premium Verificado em Nova Gerti
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>


      {/* --- SEÇÃO BENTO BOX (DOMINÂNCIA LOCAL) --- */}
      <section id="diferenciais" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto border-t border-white/5">
        
        {/* Título de Seção */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-800/10 border border-gold-800/20 mb-4">
            <span className="text-xs font-display tracking-widest text-gold-800 font-bold uppercase">Dominância Local</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white tracking-tight">
            Excelência Científica e Exclusividade em São Caetano do Sul
          </h2>
          <p className="font-sans text-gray-400 mt-4 max-w-2xl mx-auto text-base">
            Descubra por que o CS Estúdio Personal Training se tornou a principal referência de saúde de alto padrão na região.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[220px]">
          
          {/* Card 1: Venda Agressiva (Lado Esquerdo, Larga - Col 7) */}
          <div className="lg:col-span-7 lg:row-span-2 glass-panel rounded-3xl p-8 flex flex-col justify-between border border-white/5 relative overflow-hidden group hover:border-gold-800/20 transition-all duration-300">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-gold-800/5 rounded-full blur-[80px] group-hover:bg-gold-800/10 transition-colors" />
            
            <div className="relative z-10">
              <span className="text-xs font-display font-semibold tracking-wider text-gold-800 uppercase bg-gold-800/10 px-3 py-1 rounded-full">
                Liderança Local
              </span>
              <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white mt-6 mb-4 leading-tight">
                Por que o CS Estúdio Personal Training domina o mercado em São Caetano do Sul
              </h3>
              <p className="font-sans text-gray-400 leading-relaxed text-sm md:text-base max-w-xl">
                Nós não vendemos "planos de academia". Nós desenhamos sua transformação sob medida. Com metodologia voltada à biomecânica avançada, o CS Estúdio é frequentado por quem busca eficácia clínica, reabilitação muscular acelerada e hipertrofia planejada, sem o caos das academias convencionais.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-6 mt-6 border-t border-white/5 pt-6">
              <div>
                <span className="block text-3xl font-display font-bold text-white">5.0/5</span>
                <span className="text-xs text-gray-500">Nota no Google</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="block text-3xl font-display font-bold text-white">100%</span>
                <span className="text-xs text-gray-500">Foco Individualizado</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <span className="block text-3xl font-display font-bold text-white">0</span>
                <span className="text-xs text-gray-500">Filas para Aparelhos</span>
              </div>
            </div>
          </div>

          {/* Card 2: O Google Map (Lado Direito, Larga e Alta - Col 5) */}
          <div className="lg:col-span-5 lg:row-span-2 glass-panel rounded-3xl overflow-hidden border border-white/5 p-3 flex flex-col hover:border-gold-800/20 transition-all duration-300">
            <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-inner bg-onyx flex-1">
              <iframe 
                className="w-full h-full rounded-2xl shadow-xl border-0 min-h-[250px]" 
                loading="lazy" 
                src="https://maps.google.com/maps?q=-23.637669,-46.570564&z=15&output=embed"
                title="Localização do CS Estúdio Personal Training"
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-sm font-display font-semibold text-white">Rua Lourdes, 162</span>
                <span className="text-xs text-gray-400">Nova Gerti, São Caetano do Sul - SP</span>
              </div>
              <a 
                href="https://maps.google.com/?q=-23.637669,-46.570564"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-bold text-gold-800 hover:text-white transition"
              >
                <MapPin className="w-3.5 h-3.5" />
                Rotas
              </a>
            </div>
          </div>

          {/* Card 3: Biomecânica Individual (Col 4) com imagem de background real */}
          <div className="lg:col-span-4 rounded-3xl p-6 flex flex-col justify-between border border-white/5 relative overflow-hidden group hover:border-gold-800/20 transition-all duration-300">
            <img 
              src={bioImage} 
              alt="Physiological and strength monitoring training"
              className="absolute inset-0 w-full h-full object-cover brightness-[0.25] group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-800 group-hover:bg-gold-800 group-hover:text-carbono transition-colors duration-300">
              <Activity className="w-6 h-6" />
            </div>
            <div className="relative z-10">
              <h4 className="font-heading font-bold text-lg text-white mb-2">Prescrição Biomecânica</h4>
              <p className="font-sans text-xs text-gray-300 leading-relaxed">
                Cada movimento é ajustado para as suas articulações, evitando lesões e maximizando a ativação muscular baseado em ciência biomecânica aplicada.
              </p>
            </div>
          </div>

          {/* Card 4: Imagem de Treino de Alta Qualidade (Col 4) */}
          <div className="lg:col-span-4 rounded-3xl overflow-hidden border border-white/5 relative group min-h-[220px]">
            <img 
              src={trainingImage} 
              alt="Elite personal trainer coaching a client"
              className="w-full h-full object-cover brightness-[0.5] group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbono via-carbono/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[10px] font-display font-bold tracking-widest text-gold-800 uppercase block mb-1">Performance</span>
              <span className="text-sm font-heading font-semibold text-white block">Equipamentos Importados Selecionados</span>
            </div>
          </div>

          {/* Card 5: Privacidade & Agendamento Flexível (Col 4) com imagem de background real */}
          <div className="lg:col-span-4 rounded-3xl p-6 flex flex-col justify-between border border-white/5 relative overflow-hidden group hover:border-gold-800/20 transition-all duration-300">
            <img 
              src={interiorImage} 
              alt="Inside luxury boutique gym facility"
              className="absolute inset-0 w-full h-full object-cover brightness-[0.25] group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-800 group-hover:bg-gold-800 group-hover:text-carbono transition-colors duration-300">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="relative z-10">
              <h4 className="font-heading font-bold text-lg text-white mb-2">Privacidade & Flexibilidade</h4>
              <p className="font-sans text-xs text-gray-300 leading-relaxed">
                Agendamento flexível de sessões. O estúdio é reservado limitando o número de pessoas por horário para o seu conforto máximo.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* --- SEÇÃO METODOLOGIA CIENTÍFICA --- */}
      <section id="metodo" className="py-24 bg-onyx/40 border-t border-b border-white/5 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-[30%] left-[-10%] w-[300px] h-[300px] bg-scientific/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Texto da Esquerda */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-scientific/10 border border-scientific/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-scientific" />
                <span className="text-xs font-display tracking-widest text-scientific font-bold uppercase">Como Trabalhamos</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white tracking-tight leading-tight">
                Uma metodologia baseada em ciência, não em achismo.
              </h2>
              <p className="font-sans text-gray-400 mt-6 leading-relaxed">
                No CS Estúdio Personal Training, estruturamos cada treino a partir de avaliações físicas e biomecânicas. Desenvolvemos estratégias direcionadas para acelerar seus resultados, preservando sua integridade articular.
              </p>

              {/* Lista com Checkpoints */}
              <div className="mt-8 flex flex-col gap-4">
                {[
                  "Avaliação postural e de mobilidade tridimensional",
                  "Prescrição baseada em marcadores científicos de performance",
                  "Monitoramento de intensidade e carga ideal por série",
                  "Suporte total com ajustes constantes na metodologia"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-800 flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-sans text-gray-300">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA Rápido */}
              <div className="mt-10">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold-800 hover:text-white font-bold group text-sm"
                >
                  Entender o método em uma sessão experimental
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Grid de Cards da Direita */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Card Método 1 */}
              <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-gold-800/10 transition group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-800 mb-6 font-display font-bold">
                  01
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-3">Avaliação Clínica</h3>
                <p className="font-sans text-sm text-gray-400 leading-relaxed">
                  Identificamos assimetrias musculares e desvios posturais para moldar o treino perfeito para seu corpo.
                </p>
              </div>

              {/* Card Método 2 */}
              <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-gold-800/10 transition group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-800 mb-6 font-display font-bold">
                  02
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-3">Planejamento Científico</h3>
                <p className="font-sans text-sm text-gray-400 leading-relaxed">
                  Aplicações corretas de sobrecarga progressiva estruturadas estrategicamente para seu metabolismo.
                </p>
              </div>

              {/* Card Método 3 */}
              <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-gold-800/10 transition group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-800 mb-6 font-display font-bold">
                  03
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-3">Execução Monitorada</h3>
                <p className="font-sans text-sm text-gray-400 leading-relaxed">
                  Acompanhamento de cada repetição. Postura ideal mantida sob constante supervisão do seu personal.
                </p>
              </div>

              {/* Card Método 4 */}
              <div className="glass-panel p-8 rounded-3xl border border-white/5 hover:border-gold-800/10 transition group">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold-800 mb-6 font-display font-bold">
                  04
                </div>
                <h3 className="font-heading font-bold text-lg text-white mb-3">Evolução Mensurável</h3>
                <p className="font-sans text-sm text-gray-400 leading-relaxed">
                  Reavaliações sistemáticas mensais provando seus ganhos em força, resistência e redução de gordura.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* --- SEÇÃO DE AVALIAÇÕES & DEPOIMENTOS --- */}
      <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-800/10 border border-gold-800/20 mb-4">
            <span className="text-xs font-display tracking-widest text-gold-800 font-bold uppercase">Depoimentos reais</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white tracking-tight">
            O Sucesso dos Nossos Alunos
          </h2>
          <p className="font-sans text-gray-400 mt-4 max-w-2xl mx-auto text-base">
            Veja o que dizem aqueles que abandonaram as grandes academias para treinar com foco exclusivo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Marcelo Santos",
              role: "Empresário",
              comment: "O atendimento 1-on-1 no CS Estúdio mudou meu conceito de treino. Tive uma lesão de ombro recuperada em tempo recorde e ganhei massa magra treinando de forma inteligente e segura. A exclusividade de treinar sem filas na Rua Lourdes é impagável.",
              rating: 5,
              tags: ["Hipertrofia", "Reabilitação"]
            },
            {
              name: "Patrícia Lima",
              role: "Médica Cardiologista",
              comment: "Como médica, prezo muito pela base científica dos treinos. O nível técnico do CS Estúdio é altíssimo. A equipe realmente entende de fisiologia do exercício e biomecânica. Sinto-me segura e muito motivada em todas as sessões.",
              rating: 5,
              tags: ["Saúde", "Condicionamento"]
            },
            {
              name: "Gustavo Mendes",
              role: "Diretor Comercial",
              comment: "Minha agenda sempre foi caótica. A flexibilidade do CS Estúdio para ajustar meus horários de treino aliada ao foco absoluto do personal em mim me fez manter a constância pela primeira vez na vida. Em 6 meses, perdi 12kg com saúde.",
              rating: 5,
              tags: ["Emagrecimento", "Constância"]
            }
          ].map((testi, i) => (
            <div key={i} className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col justify-between hover:border-gold-800/20 transition duration-300">
              <div>
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(testi.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="font-sans text-gray-300 text-sm leading-relaxed italic mb-6">
                  "{testi.comment}"
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div>
                  <h4 className="font-heading font-bold text-sm text-white">{testi.name}</h4>
                  <span className="text-xs text-gray-500 font-sans">{testi.role}</span>
                </div>
                <div className="flex gap-1.5">
                  {testi.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] font-sans font-medium text-gold-800 bg-gold-800/5 px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* --- SEÇÃO CTA FINAL (ESCASSEZ) --- */}
      <section className="py-20 px-6 lg:px-16 max-w-6xl mx-auto mb-20 relative">
        <div className="glass-panel rounded-[2.5rem] p-10 md:p-16 border border-white/10 shadow-glass-premium text-center relative overflow-hidden group">
          {/* Background Decorative Circles */}
          <div className="absolute top-[-30%] left-[-20%] w-[350px] h-[350px] bg-gold-800/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-[-30%] right-[-20%] w-[350px] h-[350px] bg-scientific/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <span className="text-xs font-display tracking-widest text-gold-800 font-bold uppercase bg-gold-800/10 px-4 py-1.5 rounded-full mb-6">
              Apenas 5 Novas Vagas Este Mês
            </span>
            <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white tracking-tight leading-tight mb-6">
              Pronto para treinar no mais alto padrão de São Caetano do Sul?
            </h2>
            <p className="font-sans text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-2xl">
              Nossa capacidade de atendimento individual é estritamente limitada para garantir a máxima qualidade de acompanhamento. Reserve sua sessão de avaliação biomecânica VIP hoje mesmo.
            </p>

            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-gradient-to-r from-gold-800 to-gold-700 hover:from-gold-700 hover:to-gold-800 text-carbono font-bold text-lg px-10 py-5 rounded-2xl shadow-xl shadow-gold-800/20 hover:shadow-gold-800/40 hover:scale-[1.03] active:scale-95 transition-all duration-300 animate-pulse-glow"
            >
              <Phone className="w-5 h-5 fill-carbono" />
              <span>Garantir Vaga no WhatsApp</span>
              <ArrowRight className="w-5 h-5 text-carbono" />
            </a>

            <p className="text-xs text-gray-500 font-sans mt-4">
              Não cobramos taxas de cancelamento de agendamento na primeira semana.
            </p>
          </div>
        </div>
      </section>


      {/* --- FOOTER --- */}
      <footer id="localizacao" className="bg-onyx/80 border-t border-white/5 py-16 px-6 lg:px-16 text-gray-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Logo e Info Geral */}
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2 group mb-6">
              <span className="font-display font-bold text-2xl tracking-wider text-white">
                CS <span className="text-gold-800">ESTÚDIO</span>
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-scientific animate-pulse" />
            </a>
            <p className="font-sans text-sm leading-relaxed text-gray-500 max-w-sm mb-6">
              Atendimento exclusivo de personal training baseado em ciência biomecânica e reabilitação muscular de alto nível em São Caetano do Sul.
            </p>
            <div className="flex items-center gap-1.5 mb-2 text-sm text-gray-300">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-bold">5.0 / 5.0</span>
              <span className="text-gray-500 font-normal">(21 avaliações no Google Maps)</span>
            </div>
          </div>

          {/* Horários */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase mb-6">Funcionamento</h4>
            <ul className="font-sans text-sm space-y-3">
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Segunda a Sexta</span>
                <span className="text-white font-semibold">06h às 22h</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Sábados</span>
                <span className="text-white font-semibold">07h às 13h</span>
              </li>
              <li className="flex justify-between text-gray-500">
                <span>Domingos</span>
                <span>Fechado</span>
              </li>
            </ul>
          </div>

          {/* Contato & Localização */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase mb-6">Contato Direto</h4>
            <div className="font-sans text-sm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-800 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  R. Lourdes, 162 - Nova Gerti<br />
                  São Caetano do Sul - SP<br />
                  CEP 09571-470
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-800 flex-shrink-0" />
                <a href={whatsappUrl} className="hover:text-white transition">11 98369-2572</a>
              </div>
            </div>
          </div>

        </div>

        {/* Linha de Baixo */}
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-sans gap-4">
          <p>© {new Date().getFullYear()} CS Estúdio Personal Training. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Suporte Comercial</a>
            <a href="https://maps.google.com/?q=-23.637669,-46.570564" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Ver no Maps</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
