import React from 'react';
import { Container } from './ui/Container';
import { Button } from './ui/Button';

interface HeroProps {
  onDemoClick: () => void;
}

export function Hero({ onDemoClick }: HeroProps) {
  return (
    <section className="pt-28 pb-12 lg:pt-36 lg:pb-20 bg-[#F8FAFC] overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <h1 className="text-4xl md:text-[52px] leading-[1.1] font-semibold tracking-tight text-[#142F65] mb-6">
              От проверки договора<br />до согласованной редакции
            </h1>
            <p className="text-lg text-[#94A3B8] font-normal leading-relaxed mb-8 max-w-lg">
              AI Legal Platform — платформа управления договорным циклом. Проверяет договоры по правилам компании и правовым источникам, помогает принимать решения и готовить редакцию.
            </p>
            <Button size="lg" onClick={onDemoClick}>Получить доступ к демо</Button>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 w-full relative">
            <div className="relative w-full rounded-xl shadow-[0_16px_48px_-12px_rgba(20,47,101,0.1)] border border-[#CFE2F3] flex flex-col overflow-hidden bg-white">
              <img 
                src="/dashboard-mockup.png" 
                alt="AI Legal Platform Dashboard" 
                className="w-full h-auto block"
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
