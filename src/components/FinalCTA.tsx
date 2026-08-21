import React from 'react';
import { Container } from './ui/Container';

interface FinalCTAProps {
  onPilotClick: () => void;
}

export function FinalCTA({ onPilotClick }: FinalCTAProps) {
  return (
    <section className="py-28 md:py-40 bg-[#142F65] relative overflow-hidden flex flex-col justify-center">
      <Container className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">
        <h2 className="text-[36px] md:text-[52px] lg:text-[60px] font-bold text-white mb-6 md:mb-8 leading-[1.15] tracking-tight">
          Договоры под контролем.<br/>
          Бизнес в движении.
        </h2>
        <p className="text-[17px] md:text-[19px] text-white/90 mb-12 md:mb-14 max-w-3xl mx-auto leading-relaxed">
          AI Legal Platform объединяет проверку договора, корпоративные правила, правовые основания, решение специалиста и подготовку редакции в одном управляемом процессе.
        </p>
        
        <div className="flex flex-col items-center w-full">
          <button
            type="button"
            className="bg-[#FF3B30] hover:bg-[#E5352B] text-white px-10 md:px-12 py-4 md:py-5 rounded-xl font-semibold text-[17px] md:text-[18px] transition-colors mb-6 md:mb-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#142F65]"
            onClick={onPilotClick}
          >
            Обсудить пилотное внедрение
          </button>
          <p className="text-[15px] md:text-[17px] text-white/85 font-medium">
            Для пилота достаточно одного типа договоров<br className="md:hidden" /> и действующих правил компании.
          </p>
        </div>
      </Container>
    </section>
  );
}
