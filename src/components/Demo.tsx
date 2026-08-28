import React, { useRef, useState } from 'react';
import { Container } from './ui/Container';
import { Play } from 'lucide-react';

const demoVideoSrc = '/video/ai-legal-platform-demo.mp4';
const demoVideoPoster = '/video/ai-legal-platform-demo-poster.png';

export function Demo() {
  const [isVideoActive, setIsVideoActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayClick = () => {
    setIsVideoActive(true);
    window.requestAnimationFrame(() => {
      void videoRef.current?.play();
    });
  };

  return (
    <section id="demo" className="py-24 bg-white">
      <Container>
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-blue-50 text-primary text-xs font-bold tracking-wider rounded mb-4">
            ДЕМОНСТРАЦИЯ
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-primary mb-4">
            AI Legal Platform в работе
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl">
            Реальный процесс проверки договора — от загрузки документа до подготовки согласованной редакции.
          </p>
        </div>

        <div className="relative aspect-video max-w-5xl mx-auto rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 group">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            controls
            preload="metadata"
            playsInline
            poster={demoVideoPoster}
            src={demoVideoSrc}
          >
            Видео недоступно.
          </video>
          {!isVideoActive && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-800/50 transition-colors">
              <button
                type="button"
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900 rounded-full"
                aria-label="Воспроизвести демонстрацию AI Legal Platform"
                onClick={handlePlayClick}
              >
              <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform">
                <Play size={32} className="ml-2" fill="currentColor" aria-hidden="true" />
              </div>
              </button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
