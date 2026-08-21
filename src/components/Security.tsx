import React from 'react';
import { Container } from './ui/Container';
import { 
  FileText, Lock, Search, EyeOff, CheckCircle, 
  Brain, Cloud, Server, ShieldCheck, ArrowRight, ArrowDown
} from 'lucide-react';

export function Security() {
  return (
    <section id="security" className="py-20 md:py-24 bg-[#eaf2f8]">
      <Container>
        <div className="mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#142F65] mb-6 leading-tight">
            Конфиденциальные данные<br className="hidden md:block" />
            остаются под контролем
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
            Архитектура AI Legal Platform предусматривает минимизацию передачи<br className="hidden md:block" /> чувствительной информации внешним моделям ИИ.
          </p>
        </div>

        {/* Main Security Flow Diagram */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 xl:gap-6 mb-16 relative z-10">
          
          {/* Node 1: Исходный договор */}
          <div className="w-full lg:w-[190px] xl:w-[220px] shrink-0 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
            <div className="w-[72px] h-[72px] bg-slate-50 rounded-[1.25rem] flex items-center justify-center relative mb-6">
              <FileText className="text-[#142F65]" size={32} strokeWidth={1.5} aria-hidden="true" />
              <div className="absolute -bottom-1.5 -right-1.5 bg-[#FF3B30] rounded-full p-1.5 shadow-sm border-[2.5px] border-white">
                <Lock className="text-white" size={14} strokeWidth={2.5} aria-hidden="true" />
              </div>
            </div>
            <h3 className="font-bold text-[#142F65] mb-3">Исходный договор</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed">Содержит чувствительные данные компании</p>
          </div>

          {/* Arrow 1 */}
          <div className="hidden lg:flex shrink-0 text-[#94A3B8]/60">
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="flex lg:hidden justify-center text-[#94A3B8]/60 my-2">
            <ArrowDown size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>

          {/* Node 2: Шлюз конфиденциальности (Central) */}
          <div className="flex-1 w-full bg-[#142F65] rounded-3xl p-8 xl:p-10 text-white shadow-xl flex flex-col relative">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <ShieldCheck size={20} className="text-white" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold">Шлюз конфиденциальности</h3>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Inner Step 1 */}
              <div className="flex-1">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-5">
                  <Search size={22} className="text-blue-300" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h4 className="font-bold mb-3 text-[15px] leading-snug text-white">Обнаружение<br/>чувствительных данных</h4>
                <p className="text-[13px] text-blue-100/70 leading-relaxed">Находим персональные данные, финансовую и иную чувствительную информацию</p>
              </div>

              {/* Inner Arrow */}
              <div className="shrink-0 text-blue-400/50 mt-2 md:mt-12 rotate-90 md:rotate-0">
                <ArrowRight size={20} aria-hidden="true" />
              </div>

              {/* Inner Step 2 */}
              <div className="flex-1">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-5">
                  <EyeOff size={22} className="text-blue-300" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h4 className="font-bold mb-3 text-[15px] leading-snug text-white">Обезличивание<br/>и маскирование</h4>
                <p className="text-[13px] text-blue-100/70 leading-relaxed">Удаляем или маскируем данные, которые нельзя передавать внешним моделям</p>
              </div>
            </div>
            
            {/* Dotted connection points to below cards (Desktop only) */}
            <div className="hidden lg:block absolute -bottom-[48px] left-[20%] xl:left-[25%] w-[1px] h-[48px] border-l border-dashed border-[#CFE2F3]">
              <div className="w-2 h-2 border-b border-r border-[#CFE2F3] rotate-45 absolute -bottom-1 -left-[4.5px]"></div>
            </div>
            <div className="hidden lg:block absolute -bottom-[48px] right-[20%] xl:right-[25%] w-[1px] h-[48px] border-l border-dashed border-[#CFE2F3]">
              <div className="w-2 h-2 border-b border-r border-[#CFE2F3] rotate-45 absolute -bottom-1 -left-[4.5px]"></div>
            </div>
          </div>

          {/* Arrow 2 */}
          <div className="hidden lg:flex shrink-0 text-[#94A3B8]/60">
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="flex lg:hidden justify-center text-[#94A3B8]/60 my-2">
            <ArrowDown size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>

          {/* Node 3: Обезличенный текст */}
          <div className="w-full lg:w-[190px] xl:w-[220px] shrink-0 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
            <div className="w-[72px] h-[72px] bg-slate-50 rounded-[1.25rem] flex items-center justify-center relative mb-6">
              <FileText className="text-[#142F65]" size={32} strokeWidth={1.5} aria-hidden="true" />
              <div className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 rounded-full p-1 shadow-sm border-[2.5px] border-white">
                <CheckCircle className="text-white" size={14} strokeWidth={2.5} aria-hidden="true" />
              </div>
            </div>
            <h3 className="font-bold text-[#142F65] mb-3">Обезличенный текст</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed">Без персональных и иных чувствительных данных</p>
          </div>

          {/* Arrow 3 */}
          <div className="hidden lg:flex shrink-0 text-[#94A3B8]/60">
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="flex lg:hidden justify-center text-[#94A3B8]/60 my-2">
            <ArrowDown size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>

          {/* Node 4: Внешняя модель ИИ */}
          <div className="w-full lg:w-[190px] xl:w-[220px] shrink-0 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
            <div className="w-[72px] h-[72px] bg-slate-50 rounded-[1.25rem] flex items-center justify-center relative mb-6">
              <Brain className="text-[#142F65]" size={32} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h3 className="font-bold text-[#142F65] mb-3">Внешняя модель ИИ</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed">Анализирует обезличенный текст и формирует выводы</p>
          </div>

        </div>

        {/* Deployment Options Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 relative z-0">
           
          {/* Card 1: Cloud */}
          <div className="bg-white rounded-2xl p-8 flex flex-col shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col xl:flex-row gap-5">
              <div className="w-[64px] h-[64px] shrink-0 bg-[#F8FAFC] border border-slate-100 rounded-2xl flex items-center justify-center text-[#142F65]">
                <Cloud size={28} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#142F65] mb-2">Облачное размещение</h3>
                <p className="text-[15px] text-slate-600 leading-relaxed">Готовая инфраструктура и быстрый запуск.</p>
              </div>
            </div>
          </div>
          
          {/* Card 2: On-prem */}
          <div className="bg-white rounded-2xl p-8 flex flex-col shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col xl:flex-row gap-5">
              <div className="w-[64px] h-[64px] shrink-0 bg-[#F8FAFC] border border-slate-100 rounded-2xl flex items-center justify-center text-[#142F65]">
                <Server size={28} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-lg md:text-xl font-bold text-[#142F65] mb-2">Контур компании</h3>
                <p className="text-[15px] text-slate-600 leading-relaxed">Инфраструктура клиента, корпоративное хранение данных и возможность использования локальных моделей.</p>
              </div>
            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}
