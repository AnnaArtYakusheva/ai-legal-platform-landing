import React, { useState } from 'react';
import { DialogFrame } from './DialogFrame';
import type { AnalyticsConsent } from '../App';

interface CookieSettingsModalProps {
  consent: AnalyticsConsent;
  onSave: (consent: Exclude<AnalyticsConsent, 'unknown'>) => void;
  onClose: () => void;
}

export function CookieSettingsModal({ consent, onSave, onClose }: CookieSettingsModalProps) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(consent === 'accepted');

  return (
    <DialogFrame
      titleId="cookie-settings-title"
      title="Настройки cookie"
      onClose={onClose}
      maxWidthClassName="max-w-2xl"
    >
      <div className="space-y-6 text-[16px] leading-relaxed text-slate-600">
        <section className="rounded-xl border border-slate-200 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-semibold text-[#142F65]">Необходимые</h3>
              <p className="mt-1 text-[15px]">
                Используются для работы сайта и сохранения выбранных настроек.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#EAF2F8] px-3 py-1 text-[13px] font-semibold text-[#142F65]">
              Всегда активны
            </span>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-semibold text-[#142F65]">Аналитические</h3>
              <p className="mt-1 text-[15px]">
                Используются Яндекс Метрикой для анализа посещаемости сайта.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={analyticsEnabled}
              className={`relative h-8 w-14 shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2 ${
                analyticsEnabled ? 'bg-[#142F65]' : 'bg-slate-300'
              }`}
              onClick={() => setAnalyticsEnabled((value) => !value)}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${
                  analyticsEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
              <span className="sr-only">Аналитические cookie</span>
            </button>
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="button"
            className="min-h-11 rounded-lg bg-[#FF3B30] px-6 py-2.5 font-semibold text-white transition-colors hover:bg-[#E5352B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2"
            onClick={() => onSave(analyticsEnabled ? 'accepted' : 'rejected')}
          >
            Сохранить
          </button>
        </div>
      </div>
    </DialogFrame>
  );
}
