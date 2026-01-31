import React, { useState, useEffect } from 'react';
import { Droplets, Sparkles, ShieldCheck, Info, Check, Calendar, ArrowRight, Heart, Share2 } from 'lucide-react';

const CronogramaApp = () => {
  // Estado para controlar quais etapas foram concluídas (checkboxes)
  // MODIFICAÇÃO: Inicializa lendo do localStorage para lembrar o progresso
  const [completedSteps, setCompletedSteps] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cronograma_natalia_state');
      return saved ? JSON.parse(saved) : {};
    }
    return {};
  });

  // MODIFICAÇÃO: Salva no localStorage sempre que houver mudança
  useEffect(() => {
    localStorage.setItem('cronograma_natalia_state', JSON.stringify(completedSteps));
  }, [completedSteps]);

  const toggleStep = (weekIndex, stepIndex) => {
    const key = `${weekIndex}-${stepIndex}`;
    setCompletedSteps(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Função para simular compartilhamento
  const handleShare = () => {
    const text = "Oiii! Aqui está o meu Cronograma Capilar personalizado da Natália Oliveira 💆‍♀️✨";
    const url = window.location.href; // Pega o link atual da página
    
    // Tenta usar a API nativa de compartilhamento do celular (Android/iOS)
    if (navigator.share) {
      navigator.share({
        title: 'Cronograma Natália Oliveira',
        text: text,
        url: url,
      }).catch(console.error);
    } else {
      // Fallback para WhatsApp Web se não suportar nativo
      window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`, '_blank');
    }
  };

  // Cores da Identidade Visual
  const colors = {
    primaryGreen: '#3E946F',
    accentCoral: '#F06B5C',
    lightCoral: '#E88E7C',
    cream: '#FDF0DA',
    offWhite: '#F6F4F1',
    textDark: '#2C3E36', // Derivado escuro para contraste
  };

  // Dados do Cronograma (Extraídos do PDF)
  const scheduleData = [
    {
      week: 1,
      steps: [
        { type: 'Hidratação', product: 'Elseve Glycolic Gloss', icon: <Droplets className="w-5 h-5" /> },
        { type: 'Nutrição', product: 'Wella Invigo Nutri-Enrich', icon: <Sparkles className="w-5 h-5" /> },
        { type: 'Hidratação', product: 'Elseve Glycolic Gloss', icon: <Droplets className="w-5 h-5" /> },
      ]
    },
    {
      week: 2,
      steps: [
        { type: 'Hidratação', product: 'Elseve Glycolic Gloss', icon: <Droplets className="w-5 h-5" /> },
        { type: 'Reconstrução', product: 'Uso Obrigatório Truss', icon: <ShieldCheck className="w-5 h-5" /> },
        { type: 'Nutrição', product: 'Wella Invigo Nutri-Enrich', icon: <Sparkles className="w-5 h-5" /> },
      ]
    },
    {
      week: 3,
      steps: [
        { type: 'Hidratação', product: 'Elseve Glycolic Gloss', icon: <Droplets className="w-5 h-5" /> },
        { type: 'Reconstrução', product: 'Aneethun Force', icon: <ShieldCheck className="w-5 h-5" /> },
        { type: 'Nutrição', product: 'Wella Invigo Nutri-Enrich', icon: <Sparkles className="w-5 h-5" /> },
      ]
    },
    {
      week: 4,
      steps: [
        { type: 'Hidratação', product: 'Elseve Glycolic Gloss', icon: <Droplets className="w-5 h-5" /> },
        { type: 'Nutrição', product: 'Wella Invigo Nutri-Enrich', icon: <Sparkles className="w-5 h-5" /> },
        { type: 'Finalização', product: 'Pantene Colágeno + Magic Liss', icon: <Heart className="w-5 h-5" /> },
      ]
    }
  ];

  // Helper para cor de fundo do badge baseada no tipo
  const getBadgeStyle = (type) => {
    switch(type) {
      case 'Hidratação': return `bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]`;
      case 'Nutrição': return `bg-[#FDF0DA] text-[#92400E] border-[#FDE68A]`;
      case 'Reconstrução': return `bg-[#FCE7F3] text-[#BE185D] border-[#FBCFE8]`;
      case 'Finalização': return `bg-[#F3E8FF] text-[#7E22CE] border-[#E9D5FF]`;
      default: return `bg-gray-100 text-gray-800`;
    }
  };

  // Calcula progresso total
  const totalSteps = scheduleData.reduce((acc, week) => acc + week.steps.length, 0);
  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: colors.offWhite }}>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Poppins:wght@300;400;500;600&display=swap');
          
          .font-serif-custom { font-family: 'Playfair Display', serif; }
          .font-sans-custom { font-family: 'Poppins', sans-serif; }
          
          .checkbox-wrapper:hover input { border-color: ${colors.primaryGreen}; }
          .custom-shadow { box-shadow: 0 4px 20px -2px rgba(62, 148, 111, 0.1); }
          .progress-bar { transition: width 1s ease-in-out; }
        `}
      </style>

      {/* Header / Hero Section */}
      <header className="relative pt-12 pb-8 px-6 text-center overflow-hidden rounded-b-[40px] shadow-sm bg-white">
        
        {/* Botão de Compartilhar Flutuante */}
        <button 
          onClick={handleShare}
          className="absolute top-6 right-6 p-2 rounded-full bg-gray-50 text-gray-400 hover:text-[#3E946F] hover:bg-green-50 transition-colors z-20"
          aria-label="Compartilhar Cronograma"
        >
          <Share2 className="w-5 h-5" />
        </button>

        <div className="relative z-10 max-w-md mx-auto">
          <div className="flex justify-center mb-4">
            {/* Logo Simulado Baseado na Identidade */}
            <div className="flex flex-col items-center">
              <div className="mb-2 opacity-80">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={colors.primaryGreen} strokeWidth="1.5">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
              </div>
              <h1 className="font-serif-custom text-3xl tracking-wider text-gray-800 uppercase">
                Natália Oliveira
              </h1>
              <p className="font-sans-custom text-xs tracking-[0.2em] mt-1 text-gray-500 uppercase">
                Espaço Terapêutico
              </p>
            </div>
          </div>
          
          <div className="mt-8 mb-2 inline-block px-4 py-1 rounded-full text-xs font-semibold tracking-wide uppercase text-white" style={{ backgroundColor: colors.accentCoral }}>
            Pós-Alisamento
          </div>
          <h2 className="font-serif-custom text-4xl text-gray-900 mb-4 italic">
            Cronograma Capilar
          </h2>
          <p className="font-sans-custom text-sm text-gray-600 leading-relaxed max-w-xs mx-auto mb-6">
            Restaure, sele e fortaleça seus fios mantendo o efeito liso, saudável e com brilho.
          </p>

          {/* Barra de Progresso Geral */}
          <div className="bg-gray-100 rounded-full h-2 w-full max-w-xs mx-auto overflow-hidden">
            <div 
              className="h-full progress-bar" 
              style={{ 
                width: `${progressPercentage}%`,
                backgroundColor: colors.primaryGreen
              }}
            ></div>
          </div>
          <p className="text-xs text-gray-400 mt-2 font-sans-custom tracking-wide">
            {progressPercentage}% DO TRATAMENTO CONCLUÍDO
          </p>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute top-[-50px] left-[-50px] w-40 h-40 rounded-full opacity-10" style={{ backgroundColor: colors.primaryGreen }}></div>
        <div className="absolute top-[20px] right-[-30px] w-24 h-24 rounded-full opacity-20" style={{ backgroundColor: colors.lightCoral }}></div>
      </header>

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-4 py-8 space-y-8">
        
        {/* Loop das Semanas */}
        {scheduleData.map((week, wIndex) => (
          <div key={wIndex} className="bg-white rounded-3xl p-6 custom-shadow border border-gray-50 relative overflow-hidden">
            {/* Week Label */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif-custom text-2xl" style={{ color: colors.primaryGreen }}>
                Semana 0{week.week}
              </h3>
              <div className="h-px flex-1 bg-gray-100 mx-4"></div>
              <Calendar className="w-5 h-5 text-gray-300" />
            </div>

            {/* Steps */}
            <div className="space-y-4">
              {week.steps.map((step, sIndex) => {
                const isChecked = completedSteps[`${wIndex}-${sIndex}`];
                
                return (
                  <div 
                    key={sIndex} 
                    onClick={() => toggleStep(wIndex, sIndex)}
                    className={`
                      group flex items-center p-3 rounded-2xl border transition-all duration-300 cursor-pointer
                      ${isChecked ? 'bg-green-50 border-green-100' : 'bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm'}
                    `}
                  >
                    {/* Checkbox Visual */}
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center border mr-4 transition-colors shrink-0
                      ${isChecked ? 'bg-[#3E946F] border-[#3E946F]' : 'bg-transparent border-gray-300'}
                    `}>
                      {isChecked && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getBadgeStyle(step.type)}`}>
                          {step.type}
                        </span>
                      </div>
                      <p className={`font-sans-custom text-sm font-medium ${isChecked ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                        {step.product}
                      </p>
                    </div>

                    {/* Icon */}
                    <div className={`p-2 rounded-full ${isChecked ? 'text-green-700 opacity-20' : 'text-gray-400 group-hover:text-[#F06B5C]'}`}>
                      {step.icon}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Info Card / Orientacoes */}
        <div className="rounded-3xl p-8 text-white relative overflow-hidden" style={{ backgroundColor: colors.primaryGreen }}>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <Info className="w-6 h-6" style={{ color: colors.cream }} />
              <h3 className="font-serif-custom text-2xl" style={{ color: colors.cream }}>
                Orientações
              </h3>
            </div>
            
            <ul className="space-y-4 font-sans-custom text-sm font-light text-green-50">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E88E7C] mt-2 shrink-0"></div>
                <span>Reconstrução no máximo <strong>1x por semana</strong>.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E88E7C] mt-2 shrink-0"></div>
                <span>Evitar excesso de queratina (pode endurecer o fio).</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E88E7C] mt-2 shrink-0"></div>
                <span>Usar <strong>proteção térmica</strong> sempre que usar calor.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E88E7C] mt-2 shrink-0"></div>
                <span>Manutenção do corte a cada 45 dias.</span>
              </li>
            </ul>
          </div>

          {/* Background Texture */}
          <div className="absolute -bottom-10 -right-10 opacity-10">
             <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" /></svg>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center py-8 opacity-60">
           <p className="font-serif-custom text-sm text-[#3E946F]">Natália Oliveira</p>
           <p className="text-[10px] uppercase tracking-widest mt-1">Espaço Terapêutico</p>
        </div>

      </main>
    </div>
  );
};

export default CronogramaApp;