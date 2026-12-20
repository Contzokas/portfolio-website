'use client';

import { useState, useEffect } from 'react';
import Image from "next/image";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";

const awards = [
  {
    id: 1,
    rank: 'participant',
    title: "Kiefer AI Open Hackathon",
    issuer: "Kiefer",
    date: "2026-04",
    description: "Built MEDΩ, an AI-powered medical triage assistant for the Greek public health system (ΕΣΥ), using Nvidia Nemotron 120B Super, FastAPI, and React.",
    images: [],
  },
  {
    id: 2,
    rank: 'bronze',
    title: "RoboRAVE International Finals 2025",
    issuer: "RoboRAVE International (Robotics Education and Competition)",
    date: "2025-08",
    description: "Awarded Bronze medal at the RoboRAVE International Finals 2025, competing against teams from around the world in robotics challenges.",
    images: ["/awards/1758033648347.jpg"],
  },
  {
    id: 3,
    rank: 'gold',
    title: "Collabrew — Innovation & Entrepreneurship Day",
    issuer: "University of Thessaly / One Planet Thessaly",
    date: "2025-06",
    description: "Awarded 1st place for presenting the innovative business idea 'Collabrew' during the Innovation & Entrepreneurship Day held on June 5, 2025.",
    images: ["/awards/Screenshot_1.jpg", "/awards/IMG_3291.jpg"],
  },
  {
    id: 4,
    rank: 'gold',
    title: "Mouse Labyrinth (Upper / Professional)",
    issuer: "RoboRAVE Greece",
    date: "2025-04",
    description: "Won 1st place in the 'Mouse Labyrinth – Upper / Professional' category at the 1st Panhellenic RoboRAVE Greece competition.",
    images: ["/awards/1749135875952.jpg"],
  },
];

const ranks = {
  gold: { label: '1ST', color: '#EAB308' },
  silver: { label: '2ND', color: '#9CA3AF' },
  bronze: { label: '3RD', color: '#D97706' },
  participant: { label: 'PART', color: 'var(--accent)' },
};

function AwardCard({ award, onOpen }) {
  const rank = ranks[award.rank];
  return (
    <article className="panel p-6">
      <div className="flex flex-wrap items-center gap-3 mb-2 text-xs">
        <span className="text-muted">[{award.date}]</span>
        <span className="px-2 py-0.5 font-bold text-black" style={{ background: rank.color }}>{rank.label}</span>
      </div>
      <h2 className="text-lg md:text-xl font-bold mb-1">{award.title}</h2>
      <p className="text-xs text-muted mb-3">{award.issuer}</p>
      <p className="text-sm text-muted leading-relaxed">{award.description}</p>
      {award.images.length > 0 && (
        <button onClick={onOpen} className="cmd-btn mt-5 text-xs py-2">
          → view {award.images.length} {award.images.length === 1 ? 'photo' : 'photos'}
        </button>
      )}
    </article>
  );
}

function PhotoModal({ award, onClose }) {
  const [index, setIndex] = useState(0);
  const total = award.images.length;
  const rank = ranks[award.rank];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex(i => Math.min(i + 1, total - 1));
      if (e.key === 'ArrowLeft') setIndex(i => Math.max(i - 1, 0));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, total]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={award.title}
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div className="term w-full max-w-5xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="term-bar">
          <span className="truncate" style={{ color: rank.color }}>{award.title}</span>
          {total > 1 && <span className="ml-auto shrink-0">{index + 1}/{total}</span>}
          <button onClick={onClose} className={`${total > 1 ? 'ml-3' : 'ml-auto'} px-2 hover:text-accent`} aria-label="Close" autoFocus>
            [x]
          </button>
        </div>

        <div className="relative bg-black">
          <Image
            src={award.images[index]}
            alt={`${award.title}, photo ${index + 1}`}
            width={1200}
            height={800}
            className="w-full h-auto max-h-[65vh] object-contain"
          />
          {total > 1 && (
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
              <button
                onClick={() => setIndex(i => i - 1)}
                disabled={index === 0}
                className="cmd-btn bg-black/70 text-white disabled:opacity-30"
                aria-label="Previous photo"
              >
                ←
              </button>
              <button
                onClick={() => setIndex(i => i + 1)}
                disabled={index === total - 1}
                className="cmd-btn bg-black/70 text-white disabled:opacity-30"
                aria-label="Next photo"
              >
                →
              </button>
            </div>
          )}
        </div>

        <p className="p-4 text-sm text-muted border-t border-line">{award.description}</p>
      </div>
    </div>
  );
}

export default function AwardsPage() {
  const [selectedAward, setSelectedAward] = useState(null);

  return (
    <>
      <Navigation />
      <main className="max-w-4xl mx-auto px-5 pt-32">
        <PageHeader command="tail -n 20 ~/awards.log" title="Awards" comment="competitions & recognition" />

        <ol className="relative border-l border-line ml-2 space-y-6">
          {awards.map((award, i) => (
            <li key={award.id} className="relative pl-8 boot" style={{ animationDelay: `${i * 80}ms` }}>
              <span
                className="absolute -left-[5px] top-6 w-[9px] h-[9px] rounded-full"
                style={{ background: ranks[award.rank].color, boxShadow: `0 0 12px ${ranks[award.rank].color}` }}
                aria-hidden="true"
              />
              <AwardCard award={award} onOpen={() => setSelectedAward(award)} />
            </li>
          ))}
        </ol>
      </main>

      {selectedAward && <PhotoModal award={selectedAward} onClose={() => setSelectedAward(null)} />}

      <Footer />
    </>
  );
}
