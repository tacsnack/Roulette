'use client';

import { Plus, Trash2 } from 'lucide-react';

interface NameInputProps {
  names: string[];
  setNames: (names: string[]) => void;
}

export default function NameInput({ names, setNames }: NameInputProps) {
  const addName = () => {
    if (names.length < 6) {
      setNames([...names, '']);
    }
  };

  const removeName = (index: number) => {
    if (names.length > 2) {
      const newNames = names.filter((_, i) => i !== index);
      setNames(newNames);
    }
  };

  const updateName = (index: number, value: string) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Names (2-6)</h2>
        <button
          onClick={addName}
          disabled={names.length >= 6}
          className="flex items-center gap-1 rounded-md bg-blue-600 px-3 py-1 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          <Plus size={16} /> Add Name
        </button>
      </div>
      <div className="space-y-2">
        {names.map((name, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => updateName(index, e.target.value)}
              placeholder={`Person ${index + 1}`}
              className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            />
            <button
              onClick={() => removeName(index)}
              disabled={names.length <= 2}
              className="rounded-md p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
