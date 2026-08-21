import React from 'react';
import { Mail, Send } from 'lucide-react';
import { DialogFrame } from './DialogFrame';

export type ContactIntent = 'demo' | 'pilot';

interface ContactModalProps {
  intent: ContactIntent;
  onClose: () => void;
}

const telegramUrl = 'https://t.me/AnnaArtYakusheva';
const emailAddress = 'aayakusheva@gmail.com';

const content = {
  demo: {
    title: 'Доступ к демо AI Legal Platform',
    description: 'Демонстрационная версия находится в защищённом контуре.\nДля получения доступа достаточно связаться удобным способом.',
    telegramLabel: 'Написать в Telegram',
    emailLabel: 'Написать по Email',
    subject: 'Доступ к демо AI Legal Platform',
  },
  pilot: {
    title: 'Пилотное внедрение AI Legal Platform',
    description: 'Для пилота достаточно одного типа договоров и действующих правил компании.',
    telegramLabel: 'Обсудить в Telegram',
    emailLabel: 'Написать по Email',
    subject: 'Пилотное внедрение AI Legal Platform',
  },
};

export function ContactModal({ intent, onClose }: ContactModalProps) {
  const modalContent = content[intent];
  const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(modalContent.subject)}`;

  return (
    <DialogFrame titleId="contact-modal-title" title={modalContent.title} onClose={onClose}>
      <p className="whitespace-pre-line text-[16px] leading-relaxed text-slate-600">
        {modalContent.description}
      </p>

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#142F65] px-5 py-3 text-center font-semibold text-white transition-colors hover:bg-[#1e4594] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2"
        >
          <Send size={18} aria-hidden="true" />
          {modalContent.telegramLabel}
        </a>
        <a
          href={mailtoUrl}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#142F65]/20 px-5 py-3 text-center font-semibold text-[#142F65] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142F65] focus-visible:ring-offset-2"
        >
          <Mail size={18} aria-hidden="true" />
          {modalContent.emailLabel}
        </a>
      </div>
    </DialogFrame>
  );
}
