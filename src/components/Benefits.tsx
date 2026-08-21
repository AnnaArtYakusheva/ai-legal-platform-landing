import React from 'react';
import { Container } from './ui/Container';
import { FileCheck, Route, ShieldCheck, Database, Rocket, UserCheck, Shield } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      id: '01',
      title: 'Меньше\nручной работы',
      description: 'Рутинная проверка и поиск ошибок автоматизированы. Команда фокусируется на важных решениях.',
      icon: <FileCheck className="text-[#142F65]" size={28} strokeWidth={1.5} aria-hidden="true" />
    },
    {
      id: '02',
      title: 'Короткий путь\nот проверки до\nготовой редакции',
      description: 'Все этапы — от анализа рисков до предложений по редакции и протокола — в одной системе.',
      icon: <Route className="text-[#142F65]" size={28} strokeWidth={1.5} aria-hidden="true" />
    },
    {
      id: '03',
      title: 'Единые правила\nдоговорной\nработы',
      description: 'Политики компании применяются последовательно и ко всем договорам.',
      icon: <ShieldCheck className="text-[#142F65]" size={28} strokeWidth={1.5} aria-hidden="true" />
    },
    {
      id: '04',
      title: 'Корпоративные\nзнания сохраняются\nвнутри компании',
      description: 'Опыт и экспертиза накапливаются и становятся доступными всей команде.',
      icon: <Database className="text-[#142F65]" size={28} strokeWidth={1.5} aria-hidden="true" />
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-[#FFFFFF] overflow-hidden">
      <Container>
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#142F65] mb-4">
            Эффект от внедрения
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl">
            AI Legal Platform помогает компании работать быстрее, системнее и увереннее на каждом этапе договорного процесса.
          </p>
        </div>

        {/* Grid for Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1fr_1.4fr] gap-4 lg:gap-5 mb-16 relative w-full items-stretch">
          
          {/* First 4 Cards */}
          {benefits.map((benefit, index) => {
            return (
              <div key={benefit.id} className="relative flex flex-col h-full">
                {/* Number outside */}
                <div className="text-center font-bold font-mono text-[13px] text-slate-400 mb-3 xl:mb-4">
                  {benefit.id}
                </div>
                
                {/* Card */}
                <div className="bg-[#F8FAFC] border border-slate-200/60 rounded-2xl p-5 xl:p-6 flex flex-col shadow-[0_2px_10px_rgba(0,0,0,0.02)] h-full w-full relative z-10 hover:shadow-md transition-shadow">
                  <div className="w-[56px] h-[56px] mx-auto bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-5 shrink-0">
                    {benefit.icon}
                  </div>
                  <h3 className="font-semibold text-[#142F65] text-[17px] xl:text-[18px] text-center mb-4 leading-tight">
                    {benefit.title}
                  </h3>
                  <div className="w-8 h-[2px] bg-slate-200 mx-auto mb-4 shrink-0"></div>
                  <p className="text-[14px] xl:text-[15px] text-slate-600 leading-[1.5] text-center flex-grow">
                    {benefit.description}
                  </p>
                </div>

                {/* Connecting line */}
                {index < 3 && (
                  <div className="hidden lg:flex absolute top-[80px] xl:top-[88px] -right-[20px] w-[20px] z-0 items-center justify-center pointer-events-none">
                     <div className="w-full border-b border-dashed border-slate-300 relative">
                       <div className="w-1.5 h-1.5 rounded-full bg-slate-300 absolute -right-0.5 -top-[3px]"></div>
                     </div>
                  </div>
                )}
                
                {/* Arrow to Culmination Card */}
                {index === 3 && (
                  <div className="hidden lg:flex absolute top-[80px] xl:top-[88px] -right-[20px] w-[20px] z-0 items-center justify-center pointer-events-none">
                     <div className="w-full border-b border-[#142F65]/40 relative">
                       <div className="w-2 h-2 border-t border-r border-[#142F65]/50 rotate-45 absolute -right-0.5 -top-[4px]"></div>
                     </div>
                  </div>
                )}
                
                {/* Mobile vertical connection */}
                <div className="flex lg:hidden justify-center my-2 text-[#142F65]/30 shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="rotate-90" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
              </div>
            );
          })}

          {/* Culmination Card 05 */}
          <div className="relative flex flex-col h-full">
            {/* Number outside */}
            <div className="text-center font-bold font-mono text-[14px] text-[#142F65] mb-3 xl:mb-4">
              05
            </div>
            
            <div className="bg-[#EAF2F8] border border-blue-100/60 rounded-2xl xl:rounded-3xl p-6 xl:p-8 flex flex-col shadow-[0_4px_20px_rgba(20,47,101,0.06)] h-full w-full relative z-10">
              <div className="w-[72px] h-[72px] mx-auto bg-white rounded-2xl shadow-sm border border-blue-50 flex items-center justify-center mb-5 shrink-0 relative">
                <Rocket className="text-[#142F65]" size={36} strokeWidth={1.5} aria-hidden="true" />
                <div className="absolute top-[16px] right-[16px] w-2 h-2 rounded-full bg-[#FF3B30]"></div>
              </div>
              <h3 className="font-bold text-[#142F65] text-[20px] xl:text-[22px] text-center mb-5 leading-tight">
                Ускорение работы<br/>со сделками
              </h3>
              <div className="w-12 h-[2px] bg-blue-200 mx-auto mb-5 shrink-0"></div>
              <p className="text-[14px] xl:text-[15px] text-slate-700 leading-[1.5] text-center flex-grow">
                Быстрое согласование и меньше задержек — решения принимаются оперативнее, бизнес двигается быстрее.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Full-width Panel with Two Blocks */}
        <div className="w-full bg-white rounded-2xl border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-stretch shadow-sm">
          
          {/* Left Block */}
          <div className="flex-1 flex flex-col xl:flex-row gap-5 xl:gap-6 items-start xl:items-center">
            <div className="w-[56px] h-[56px] xl:w-[64px] xl:h-[64px] shrink-0 bg-[#F8FAFC] rounded-2xl flex items-center justify-center text-[#142F65] border border-slate-100">
              <UserCheck size={28} className="xl:hidden" strokeWidth={1.5} aria-hidden="true" />
              <UserCheck size={32} className="hidden xl:block" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-[17px] md:text-[18px] font-bold text-[#142F65] mb-2">
                Решения остаются за человеком.
              </h3>
              <p className="text-[14px] md:text-[15px] text-slate-600 leading-relaxed">
                AI Legal Platform берёт на себя повторяющиеся операции, но итоговые решения принимают специалисты компании.
              </p>
            </div>
          </div>
          
          {/* Divider */}
          <div className="hidden md:block w-[1px] bg-slate-100 shrink-0"></div>
          <div className="md:hidden h-[1px] w-full bg-slate-100 shrink-0"></div>

          {/* Right Block */}
          <div className="flex-1 flex flex-col xl:flex-row gap-5 xl:gap-6 items-start xl:items-center">
            <div className="w-[56px] h-[56px] xl:w-[64px] xl:h-[64px] shrink-0 bg-[#F8FAFC] rounded-2xl flex items-center justify-center text-[#142F65] border border-slate-100">
              <Shield size={28} className="xl:hidden" strokeWidth={1.5} aria-hidden="true" />
              <Shield size={32} className="hidden xl:block" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-[17px] md:text-[18px] font-bold text-[#142F65] mb-2">
                Больше контроля. Меньше рутины. Сильнее команда.
              </h3>
              <p className="text-[14px] md:text-[15px] text-slate-600 leading-relaxed">
                Компания сохраняет контроль, а команда фокусируется на задачах, требующих профессиональной экспертизы.
              </p>
            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}
