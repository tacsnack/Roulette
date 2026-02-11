'use client';

import { useState } from 'react';
import NameInput from '@/components/NameInput';
import InstrumentSelector from '@/components/InstrumentSelector';
import SpinningWheel from '@/components/SpinningWheel';
import confetti from 'canvas-confetti';
import { DEFAULT_INSTRUMENTS } from '@/lib/constants';

export default function Home() {
  const [names, setNames] = useState<string[]>(['', '']);
  const [selectedInstruments, setSelectedInstruments] = useState<string[]>(DEFAULT_INSTRUMENTS);
  const [assignments, setAssignments] = useState<{ name: string; instruments: string[] }[] | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const assignInstruments = () => {
    const activeNames = names.filter(n => n.trim() !== '');
    if (activeNames.length < 2) {
      alert('Please enter at least 2 names.');
      return;
    }

    if (selectedInstruments.length === 0) {
      alert('Please select at least one instrument.');
      return;
    }

    const shuffledInstruments = [...selectedInstruments].sort(() => Math.random() - 0.5);

    // Distribute all instruments among active names
    const newAssignments = activeNames.map((name) => ({
      name,
      instruments: [] as string[],
    }));

    shuffledInstruments.forEach((instrument, index) => {
      const personIndex = index % activeNames.length;
      newAssignments[personIndex].instruments.push(instrument);
    });

    setAssignments(newAssignments);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-8 bg-gray-50 text-black">
      <div className="max-w-5xl w-full space-y-12">
        <header className="text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-7xl">
            Instrument <span className="text-red-600">Roulette</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Enter 2-6 names, select your instruments, and spin to see who plays what.
            All instruments will be distributed!
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8 bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            <NameInput names={names} setNames={setNames} />
            <div className="h-px bg-gray-100 w-full" />
            <InstrumentSelector
              selectedInstruments={selectedInstruments}
              setSelectedInstruments={setSelectedInstruments}
            />
          </div>

          <div className="flex flex-col items-center justify-center space-y-12">
            <SpinningWheel
              items={selectedInstruments}
              isSpinning={isSpinning}
              setIsSpinning={setIsSpinning}
              onSpinEnd={assignInstruments}
            />

            {assignments && !isSpinning && (
              <div className="w-full bg-white p-8 rounded-3xl shadow-2xl border-2 border-red-500 animate-in fade-in zoom-in duration-500">
                <h3 className="text-3xl font-black text-center mb-6 text-gray-900">The Lineup</h3>
                <div className="grid gap-4">
                  {assignments.map((assignment, idx) => (
                    <div key={idx} className="flex flex-col p-4 rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-100">
                      <span className="font-bold text-xl text-gray-900">{assignment.name}</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {assignment.instruments.length > 0 ? (
                          assignment.instruments.map((inst, i) => (
                            <span key={i} className="px-3 py-1 bg-white rounded-full text-red-600 font-bold text-sm border border-red-200 shadow-sm">
                              {inst}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400 italic">No instruments assigned</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <footer className="mt-20 text-gray-400 text-sm">
        Ready to rock? Spin again for a new setup!
      </footer>
    </main>
  );
}
