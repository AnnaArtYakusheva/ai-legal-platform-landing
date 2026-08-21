import React from 'react';
import { Container } from './ui/Container';
import { Briefcase, Users, FileStack } from 'lucide-react';

export function ForWhom() {
  const scenarios = [
    {
      num: '01',
      icon: <Briefcase size={32} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Компания без штатного юриста',
      description: 'Когда договорная работа находится у руководителя, менеджера, бухгалтера или внешнего специалиста.',
    },
    {
      num: '02',
      icon: <Users size={32} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Небольшая юридическая команда',
      description: 'Когда значительная часть экспертного времени уходит на повторяющуюся проверку и согласование договоров.',
    },
    {
      num: '03',
      icon: <FileStack size={32} strokeWidth={1.5} aria-hidden="true" />,
      title: 'Большой поток договоров',
      description: 'Когда важно сохранять единый подход к проверке и качеству договорной работы при росте количества документов.',
    },
  ];

  return (
    <section id="for-whom" className="py-24 bg-slate-50">
      <Container>
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#142F65] mb-6">
            Кому особенно полезен AI Legal Platform
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {scenarios.map((scenario, index) => (
            <div key={index} className="bg-white p-8 md:p-10 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col group">
              {/* Thin left accent */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#142F65]"></div>
              
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 bg-[#F8FAFC] border border-slate-100 text-[#142F65] rounded-2xl flex items-center justify-center shrink-0">
                  {scenario.icon}
                </div>
                <span className="text-2xl md:text-3xl font-bold text-slate-200 tracking-wider font-mono">
                  {scenario.num}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-[#142F65] mb-4 leading-tight">{scenario.title}</h3>
              <p className="text-slate-600 leading-relaxed text-[15px]">
                {scenario.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
