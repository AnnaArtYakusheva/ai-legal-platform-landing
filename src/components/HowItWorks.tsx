import React, { useState, useEffect } from 'react';
import { Container } from './ui/Container';
import { motion, useReducedMotion } from 'motion/react';

const steps = [
  {
    id: '01',
    title: 'Договор',
    description: 'Загрузка документа и подготовка к проверке.',
    details: [],
  },
  {
    id: '02',
    title: 'Проверка',
    description: '',
    details: ['Риски', 'Политики компании', 'Правовые источники'],
  },
  {
    id: '03',
    title: 'Решение',
    description: '',
    details: ['Решение специалиста', 'Переговорная позиция'],
  },
  {
    id: '04',
    title: 'Редакция',
    description: '',
    details: ['Предлагаемая редакция', 'Протокол разногласий'],
  },
  {
    id: '05',
    title: 'Готовый документ',
    description: 'Результат договорной работы.',
    details: [],
  },
];

export function HowItWorks() {
  const [phase, setPhase] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const timer = setInterval(() => {
      setPhase((prev) => (prev < 10 ? prev + 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const activeStep = shouldReduceMotion ? steps.length - 1 : Math.min(4, Math.floor(phase / 2));
  const impulseTarget = shouldReduceMotion ? steps.length - 1 : Math.min(4, Math.floor((phase + 1) / 2));
  const isResetting = phase === 0;

  return (
    <section id="how-it-works" className="py-32 bg-[#EAF2F8]">
      <Container>
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#142F65] mb-4 tracking-tight">
            Как работает AI Legal Platform
          </h2>
          <div className="max-w-3xl">
            <p className="text-xl text-[#142F65] font-medium mb-2">
              Весь договорный процесс — в одной системе.
            </p>
            <p className="text-slate-600">
              От загрузки и проверки договора до принятия решения и подготовки согласованной редакции.
            </p>
          </div>
        </div>

        <div className="relative">
          {/* Desktop/Tablet Horizontal Layout */}
          <div className="hidden md:flex justify-between relative">
            {/* Connecting Line Base */}
            <div className="absolute top-[36px] left-[6rem] right-[6rem] h-[2px] bg-[#CFE2F3] z-0">
              {/* Animated Signal Line */}
              {!shouldReduceMotion && (
                <motion.div 
                  className="absolute top-1/2 -translate-y-1/2 flex items-center justify-end z-0 w-12"
                  initial={{ left: '0%', x: '-50%' }}
                  animate={{ left: `${(impulseTarget / (steps.length - 1)) * 100}%`, x: '-50%' }}
                  transition={{ duration: isResetting ? 0 : 1, ease: "easeInOut" }}
                >
                  <div className="h-[2px] w-full bg-[#FF3B30] opacity-60 rounded-l-full"></div>
                  <div className="h-2.5 w-2.5 rounded-full bg-[#FF3B30] shrink-0 -ml-1 shadow-sm"></div>
                </motion.div>
              )}
            </div>

            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isPast = index < activeStep;
              
              return (
                <div key={step.id} className="relative z-10 w-48 flex flex-col items-center text-center">
                  <div className={`w-[72px] h-[72px] rounded-2xl flex items-center justify-center text-xl font-bold mb-6 transition-all duration-500 ${
                    shouldReduceMotion ? 'bg-white border-2 border-[#142F65] text-[#142F65]' :
                    isActive ? 'bg-[#142F65] text-white shadow-[0_0_0_4px_rgba(20,47,101,0.15)] scale-110' :
                    isPast ? 'bg-white border-2 border-[#142F65] text-[#142F65]' : 'bg-white border border-[#94A3B8]/50 text-slate-500'
                  }`}>
                    {step.id}
                  </div>
                  
                  <div className="transition-all duration-500">
                    <h3 className={`font-bold mb-2 text-lg ${isActive || shouldReduceMotion ? 'text-[#142F65]' : 'text-slate-700'}`}>
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className={`text-[15px] leading-snug ${isActive || shouldReduceMotion ? 'text-slate-600' : 'text-slate-500'}`}>{step.description}</p>
                    )}
                    {step.details.length > 0 && (
                      <div className="flex flex-col gap-1.5 mt-3">
                        {step.details.map((detail, i) => (
                          <span key={i} className="text-[13px] bg-white border border-[#CFE2F3] text-[#142F65]/80 px-2.5 py-1.5 rounded-md">
                            {detail}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Vertical Layout */}
          <div className="flex md:hidden flex-col relative">
            {steps.map((step, index) => {
              const isActive = index === activeStep;
              const isPast = index < activeStep;
              const isImpulseMovingToNext = impulseTarget === index + 1 && !isResetting && !shouldReduceMotion;

              return (
                <div key={step.id} className="flex gap-6 relative">
                  <div className="flex flex-col items-center">
                    <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-base font-bold transition-all duration-500 z-10 ${
                      shouldReduceMotion ? 'bg-white border-2 border-[#142F65] text-[#142F65]' :
                      isActive ? 'bg-[#142F65] text-white shadow-[0_0_0_4px_rgba(20,47,101,0.15)] scale-110' :
                      isPast ? 'bg-white border-2 border-[#142F65] text-[#142F65]' : 'bg-white border border-[#94A3B8]/50 text-slate-500'
                    }`}>
                      {index + 1}
                    </div>
                    {/* Segment Line */}
                    {index < steps.length - 1 && (
                      <div className="w-[2px] h-full min-h-[4rem] bg-[#CFE2F3] relative my-2">
                        {isImpulseMovingToNext && (
                           <motion.div
                             className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-end h-10 w-3"
                             initial={{ top: '0%', y: '0%' }}
                             animate={{ top: '100%', y: '-100%' }}
                             transition={{ duration: 1, ease: "easeInOut" }}
                           >
                             <div className="w-[2px] h-full bg-[#FF3B30] opacity-60 rounded-t-full"></div>
                             <div className="w-2.5 h-2.5 rounded-full bg-[#FF3B30] shrink-0 -mt-1 shadow-sm"></div>
                           </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="pb-8 transition-all duration-500">
                    <h3 className={`font-bold mb-2 text-lg ${isActive || shouldReduceMotion ? 'text-[#142F65]' : 'text-slate-700'}`}>
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className={`text-[15px] leading-snug mb-2 ${isActive || shouldReduceMotion ? 'text-slate-600' : 'text-slate-500'}`}>{step.description}</p>
                    )}
                    {step.details.length > 0 && (
                      <div className="flex flex-col gap-1.5 items-start mt-3">
                        {step.details.map((detail, i) => (
                          <span key={i} className="text-[13px] bg-white border border-[#CFE2F3] text-[#142F65]/80 px-2.5 py-1.5 rounded-md">
                            {detail}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
