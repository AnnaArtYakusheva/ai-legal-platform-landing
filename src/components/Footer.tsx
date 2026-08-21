import React from 'react';
import { Container } from './ui/Container';
import type { LegalDocumentType } from './LegalModal';

interface FooterProps {
  onDemoClick: () => void;
  onLegalClick: (documentType: LegalDocumentType) => void;
  onCookieSettingsClick: () => void;
}

export function Footer({ onDemoClick, onLegalClick, onCookieSettingsClick }: FooterProps) {
  return (
    <footer className="bg-[#FFFFFF] text-slate-500 py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-10 mb-12 md:mb-16">
          <div className="md:col-span-1">
            <img
              src="/ai-legal-platform-horizontal-logo.svg"
              alt="AI Legal Platform"
              className="h-11 w-auto object-contain mb-4"
            />
            <p className="text-[15px] leading-relaxed text-slate-500">
              AI-платформа управления<br className="hidden xl:block" /> договорным циклом.
            </p>
          </div>
          
          <div>
            <h4 className="text-[#142F65] text-[16px] font-semibold mb-5 md:mb-6">Продукт</h4>
            <ul className="space-y-4 md:space-y-5 text-[16px] font-medium text-slate-500/95">
              <li><a href="#how-it-works" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Как работает</a></li>
              <li><a href="#demo" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Демонстрация</a></li>
              <li><a href="#for-whom" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Для кого</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[#142F65] text-[16px] font-semibold mb-5 md:mb-6">Компаниям</h4>
            <ul className="space-y-4 md:space-y-5 text-[16px] font-medium text-slate-500/95">
              <li><a href="#security" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Безопасность</a></li>
              <li><a href="#benefits" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Выгоды</a></li>
              <li><a href="#faq" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Вопросы</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[#142F65] text-[16px] font-semibold mb-5 md:mb-6">Контакты</h4>
            <ul className="space-y-4 md:space-y-5 text-[16px] font-medium text-slate-500/95 mb-6 md:mb-8">
              <li><a href="mailto:aayakusheva@gmail.com" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Email</a></li>
              <li><a href="https://t.me/AnnaArtYakusheva" target="_blank" rel="noopener noreferrer" className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md">Telegram</a></li>
            </ul>
            <a
              href="https://demo.ailegalplatform.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#142F65] font-semibold text-[16px] hover:text-blue-800 transition-colors inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md"
            >
              Открыть демо <span className="ml-1.5 text-[16px]">→</span>
            </a>
          </div>
        </div>
        
        <div className="pt-6 border-t border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[14px] text-slate-500">
          <div>
            © 2026 AI Legal Platform · Разработано{' '}
             <a
                href="https://anna-art-ai.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md"
              >
                <span className="text-[#142F65]">Anna</span>
                <span className="text-[#FF3B30]">Art</span>
                <span className="text-[#142F65]">AI ↗</span>
              </a>
            </div>
          <div className="flex flex-wrap items-center gap-2 md:gap-3 text-[14px]">
            <button
              type="button"
              className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md"
              onClick={() => onLegalClick('privacy')}
            >
              Политика обработки персональных данных
            </button>
            <span className="hidden md:inline text-slate-300">·</span>
            <button
              type="button"
              className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md"
              onClick={() => onLegalClick('terms')}
            >
              Условия использования сайта
            </button>
            <span className="hidden md:inline text-slate-300">·</span>
            <button
              type="button"
              className="hover:text-[#142F65] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-md"
              onClick={onCookieSettingsClick}
            >
              Настройки cookie
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
