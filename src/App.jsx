import React, { useEffect, useRef } from 'react';
import { legacyMarkup } from './legacyMarkup';
import { legacyScripts } from './legacyScripts';
import { setupPageMode } from './pageMode';
import { setupFormulaFx } from './formulaFx';
import { setupSiteFx } from './siteFx';
import { setupLogoFx } from './logoFx';
import { setupNotaFx } from './notaFx';
import { setupVideoFx } from './videoFx';
import { setupLatihanFx } from './latihanFx';
import { setupFeedbackFx } from './feedbackFx';
import { setupHelpFx } from './helpFx';
import { setupMusicFx } from './musicFx';
import { setupHeroMicFx } from './heroMicFx';

export default function App() {
  const mountRef = useRef(null);

  useEffect(() => {
    const root = mountRef.current;
    if (!root) return;
    root.innerHTML = legacyMarkup;

    // Run the existing BICARA interactions after the original interface is mounted.
    legacyScripts.forEach((source) => {
      const script = document.createElement('script');
      script.textContent = source;
      document.body.appendChild(script);
    });
    document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true }));
    setupLogoFx();
    setupSiteFx();
    setupNotaFx();
    setupVideoFx();
    setupLatihanFx();
    setupFeedbackFx();
    setupHelpFx();
    setupMusicFx();
    setupHeroMicFx();
    setupFormulaFx(root);
    setupPageMode(root);

    // React-powered visual enhancement layer.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const glow = document.createElement('div');
      glow.className = 'react-cursor-glow';
      document.body.appendChild(glow);
      const moveGlow = (event) => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
      };
      window.addEventListener('pointermove', moveGlow, { passive: true });

      const candidates = root.querySelectorAll(
        'section.content, .card, .topic-card, .formula-card, .feature-card, .game-card, .video-card, .note-card, .theme-card'
      );
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      candidates.forEach((element) => {
        element.classList.add('reveal-on-scroll');
        observer.observe(element);
      });

      return () => {
        window.removeEventListener('pointermove', moveGlow);
        observer.disconnect();
        glow.remove();
      };
    }
  }, []);

  return <div className="bicara-react-app" ref={mountRef} />;
}
