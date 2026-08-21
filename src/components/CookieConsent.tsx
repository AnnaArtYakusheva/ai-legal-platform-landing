import React from 'react';
import type { AnalyticsConsent } from '../App';

interface CookieConsentProps {
  onChoose: (consent: Exclude<AnalyticsConsent, 'unknown'>) => void;
  onPrivacyClick: () => void;
}

export function CookieConsent({ onChoose, onPrivacyClick }: CookieConsentProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] px-4 pb-4 sm:px-6 sm:pb-6 pointer-events-none">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl pointer-events-auto md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <h2 className="text-[17px] font-semibold text-[#142F65]">Мы используем файлы cookie</h2>
          <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
            Они помогают анализировать посещаемость сайта с помощью Яндекс Метрики.{' '}
            <button
              type="button"
              className="font-medium text-[#142F65] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 rounded-sm"
              onClick={onPrivacyClick}
            >
              Подробнее
            </button>
            {' '}— в Политике обработки персональных данных.
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button
            type="button"
            className="min-h-11 rounded-lg border border-[#142F65]/20 px-5 py-2.5 text-[15px] font-semibold text-[#142F65] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2"
            onClick={() => onChoose('rejected')}
          >
            Отклонить
          </button>
          <button
            type="button"
            className="min-h-11 rounded-lg bg-[#FF3B30] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#E5352B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2"
            onClick={() => onChoose('accepted')}
          >
            Принять
          </button>
        </div>
      </div>
    </div>
  );
}
