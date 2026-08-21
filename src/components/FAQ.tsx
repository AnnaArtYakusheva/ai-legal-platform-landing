import React, { useState } from 'react';
import { Container } from './ui/Container';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Заменяет ли AI Legal Platform юриста?',
    answer: 'Нет. Платформа автоматизирует анализ и подготовительные этапы договорной работы, но ключевые юридические решения остаются за специалистом.'
  },
  {
    question: 'Можно ли настроить проверку под правила нашей компании?',
    answer: 'Да. Внутренние требования компании оформляются в политики, которые система использует при проверке договоров.'
  },
  {
    question: 'Откуда система берёт правовые основания?',
    answer: 'AI Legal Platform работает с отдельной базой правовых источников и позволяет связать результат анализа с релевантными нормами права.'
  },
  {
    question: 'Как защищаются конфиденциальные данные?',
    answer: 'Архитектура предусматривает обнаружение и обезличивание чувствительной информации до обращения к внешним моделям ИИ, чтобы минимизировать передачу конфиденциальных данных.'
  },
  {
    question: 'Можно ли разместить AI Legal Platform в контуре компании?',
    answer: 'Архитектура предусматривает как облачное размещение, так и вариант развёртывания в инфраструктуре клиента.'
  },
  {
    question: 'Зависит ли платформа от конкретной модели ИИ?',
    answer: 'Нет. Архитектура проектируется независимо от конкретного поставщика и предусматривает использование внешних, частных и локальных моделей.'
  },
  {
    question: 'Как проходит пилотное внедрение?',
    answer: 'Пилот можно начать с одного типа договоров и действующих правил компании, чтобы проверить работу платформы на реальном договорном процессе.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <Container>
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#142F65] mb-4">
            Частые вопросы
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl">
            Главное о работе платформы, безопасности и внедрении.
          </p>
        </div>
        
        <div className="w-full">
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={`rounded-xl border transition-colors duration-300 ${isOpen ? 'bg-[#F8FAFC] border-slate-200' : 'bg-white border-slate-200 hover:border-slate-300'}`}
                >
                  <button
                    className="w-full text-left px-6 xl:px-8 py-5 xl:py-6 flex items-center justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-xl"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-trigger-${index}`}
                  >
                    <span className={`font-medium text-[16px] md:text-[18px] pr-8 ${isOpen ? 'text-[#142F65]' : 'text-slate-800'}`}>
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#142F65]' : 'text-slate-400'}`} 
                      size={24} 
                      aria-hidden="true"
                    />
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${index}`}
                  >
                    <div className="px-6 xl:px-8 pb-6 xl:pb-8 pt-2 text-[15px] md:text-[16px] text-slate-600 leading-relaxed border-t border-slate-200/60 mx-0 xl:mx-0">
                      {faq.answer}
                    </div>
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
