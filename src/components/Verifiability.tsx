import React from 'react';
import { Container } from './ui/Container';
import { FileText, AlertTriangle, Book, Scale, UserCheck, FileEdit } from 'lucide-react';

export function Verifiability() {
  const flow = [
    { id: '01', title: 'Условие договора', icon: FileText, isRisk: false },
    { id: '02', title: 'Выявленный риск', icon: AlertTriangle, isRisk: true },
    { id: '03', title: 'Политика компании', icon: Book, isRisk: false },
    { id: '04', title: 'Правовой источник', icon: Scale, isRisk: false },
    { id: '05', title: 'Решение специалиста', icon: UserCheck, isRisk: false },
    { id: '06', title: 'Редакция', icon: FileEdit, isRisk: false }
  ];

  return (
    <section className="py-24 md:py-32 bg-[#f9fafb]">
      <Container>
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#142F65] mb-6 tracking-tight">
            Результат, который можно проверить
          </h2>
          <p className="text-lg text-[#94A3B8] max-w-3xl font-normal leading-relaxed">
            Каждый вывод AI Legal Platform связан с условиями договора, правилами компании и правовыми основаниями.
          </p>
        </div>

        {/* Visual Flow */}
        <div className="relative w-full">
          {/* Desktop/Tablet Horizontal Layout */}
          <div className="hidden md:flex items-start w-full relative">
            {flow.map((item, index) => {
              const Icon = item.icon;
              const isLast = index === flow.length - 1;
              return (
                <React.Fragment key={item.id}>
                  <div className="flex flex-col items-center w-[140px] lg:w-[170px] shrink-0 z-10">
                    <div className={`w-[64px] h-[64px] lg:w-[80px] lg:h-[80px] rounded-full flex items-center justify-center text-white mb-6 transition-colors ${
                      item.isRisk ? 'bg-[#FF3B30] shadow-[0_4px_16px_rgba(255,59,48,0.25)]' : 'bg-[#142F65] shadow-[0_4px_16px_rgba(20,47,101,0.15)]'
                    }`}>
                      <Icon size={32} strokeWidth={1.5} className="w-8 h-8 lg:w-10 lg:h-10" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col items-center text-center px-1">
                      <span className={`text-[13px] font-bold tracking-widest mb-2 ${item.isRisk ? 'text-[#FF3B30]' : 'text-[#94A3B8]'}`}>
                        {item.id}
                      </span>
                      <span className={`text-[15px] lg:text-base leading-snug font-medium ${item.isRisk ? 'text-[#FF3B30]' : 'text-[#142F65]'}`}>
                        {item.title}
                      </span>
                    </div>
                  </div>

                  {/* Connecting Line */}
                  {!isLast && (
                    <div className="flex-1 mt-[32px] lg:mt-[40px] relative z-0 flex items-center -mx-4 lg:-mx-6">
                      <div className="w-full h-[1px] bg-[#CFE2F3]"></div>
                      <div className="w-2 h-2 border-t border-r border-[#CFE2F3] rotate-45 absolute right-1/2 translate-x-1/2"></div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Mobile Vertical Layout */}
          <div className="flex md:hidden flex-col w-full relative pl-2">
            {flow.map((item, index) => {
              const Icon = item.icon;
              const isLast = index === flow.length - 1;
              return (
                <div key={item.id} className="flex flex-col">
                  <div className="flex items-center gap-6 relative z-10">
                    <div className={`shrink-0 w-16 h-16 rounded-full flex items-center justify-center text-white ${
                      item.isRisk ? 'bg-[#FF3B30] shadow-[0_4px_12px_rgba(255,59,48,0.25)]' : 'bg-[#142F65] shadow-[0_4px_12px_rgba(20,47,101,0.15)]'
                    }`}>
                      <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="flex flex-col">
                      <span className={`text-xs font-bold tracking-widest mb-1.5 ${item.isRisk ? 'text-[#FF3B30]' : 'text-[#94A3B8]'}`}>
                        {item.id}
                      </span>
                      <span className={`text-lg font-medium ${item.isRisk ? 'text-[#FF3B30]' : 'text-[#142F65]'}`}>
                        {item.title}
                      </span>
                    </div>
                  </div>
                  
                  {/* Connecting Line Vertical */}
                  {!isLast && (
                    <div className="h-10 w-16 flex items-center justify-center relative my-1 shrink-0">
                      <div className="w-[1px] h-full bg-[#CFE2F3]"></div>
                      <div className="w-2 h-2 border-b border-r border-[#CFE2F3] rotate-45 absolute top-1/2 -translate-y-1/2"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* New Compact Footer Block */}
        <div className="mt-16 flex items-start">
          <div className="flex flex-wrap items-center gap-3 text-[13px] md:text-sm text-[#94A3B8] font-medium">
            <span>Что обнаружено</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#CFE2F3]"></span>
            <span>Почему</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#CFE2F3]"></span>
            <span>На каком основании</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#CFE2F3]"></span>
            <span>Какое решение принято</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
