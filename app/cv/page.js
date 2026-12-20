'use client';

import { useState } from 'react';
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";

const cvFiles = {
  en: { href: '/cv-english.pdf', download: 'Constantinos_Tzokas_CV_EN.pdf', label: 'English' },
  el: { href: '/cv-greek.pdf', download: 'Constantinos_Tzokas_CV_EL.pdf', label: 'Greek' },
};

export default function CVPage() {
  const [language, setLanguage] = useState('en');
  const cv = cvFiles[language];

  return (
    <>
      <Navigation />
      <main className="max-w-5xl mx-auto px-5 pt-32">
        <PageHeader command={`open cv.pdf --lang=${language}`} title="CV" comment="view and download my resume">
          <div className="flex items-center gap-3">
            <div role="group" aria-label="CV language" className="flex border border-line rounded">
              {Object.keys(cvFiles).map((key) => (
                <button
                  key={key}
                  onClick={() => setLanguage(key)}
                  aria-pressed={language === key}
                  className={`px-4 py-2 text-xs transition-colors ${
                    language === key ? 'bg-accent text-accent-ink font-bold' : 'text-muted hover:text-fg'
                  }`}
                >
                  --{key}
                </button>
              ))}
            </div>
            <a href={cv.href} download={cv.download} className="cmd-btn cmd-btn-primary">download ↓</a>
          </div>
        </PageHeader>

        <div className="term overflow-hidden">
          <div className="term-bar">
            <span className="term-dot" /><span className="term-dot" /><span className="term-dot" />
            <span className="ml-auto">{cv.href.slice(1)}</span>
          </div>
          <div className="aspect-[8.5/11] w-full bg-white">
            <iframe src={cv.href} className="w-full h-full border-0" title={`CV (${cv.label})`} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
