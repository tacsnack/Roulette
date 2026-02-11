'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_INSTRUMENTS } from '@/lib/constants';

interface InstrumentSelectorProps {
  selectedInstruments: string[];
  setSelectedInstruments: (instruments: string[]) => void;
}

export default function InstrumentSelector({
  selectedInstruments,
  setSelectedInstruments,
}: InstrumentSelectorProps) {
  const [newInstrument, setNewInstrument] = useState('');

  const toggleInstrument = (instrument: string) => {
    if (selectedInstruments.includes(instrument)) {
      setSelectedInstruments(selectedInstruments.filter((i) => i !== instrument));
    } else {
      setSelectedInstruments([...selectedInstruments, instrument]);
    }
  };

  const addCustomInstrument = (e: React.FormEvent) => {
    e.preventDefault();
    if (newInstrument && !selectedInstruments.includes(newInstrument)) {
      setSelectedInstruments([...selectedInstruments, newInstrument]);
      setNewInstrument('');
    }
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <h2 className="text-xl font-semibold">Instruments</h2>
      <div className="flex flex-wrap gap-2">
        {DEFAULT_INSTRUMENTS.map((instrument) => (
          <button
            key={instrument}
            onClick={() => toggleInstrument(instrument)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedInstruments.includes(instrument)
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {instrument}
          </button>
        ))}
      </div>

      <form onSubmit={addCustomInstrument} className="flex items-center gap-2">
        <input
          type="text"
          value={newInstrument}
          onChange={(e) => setNewInstrument(e.target.value)}
          placeholder="Add custom instrument"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
        />
        <button
          type="submit"
          className="flex items-center gap-1 rounded-md bg-purple-600 px-3 py-2 text-white hover:bg-purple-700"
        >
          <Plus size={16} /> Add
        </button>
      </form>

      {selectedInstruments.filter(i => !DEFAULT_INSTRUMENTS.includes(i)).length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-500">Custom Instruments:</p>
          <div className="flex flex-wrap gap-2">
            {selectedInstruments
              .filter((i) => !DEFAULT_INSTRUMENTS.includes(i))
              .map((instrument) => (
                <div
                  key={instrument}
                  className="flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700"
                >
                  {instrument}
                  <button
                    onClick={() => toggleInstrument(instrument)}
                    className="ml-1 text-purple-400 hover:text-purple-600"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
