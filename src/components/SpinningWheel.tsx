'use client';

import { motion, useAnimation } from 'framer-motion';
import { useState } from 'react';

interface SpinningWheelProps {
  onSpinEnd: () => void;
  isSpinning: boolean;
  setIsSpinning: (spinning: boolean) => void;
  items: string[];
}

export default function SpinningWheel({
  onSpinEnd,
  isSpinning,
  setIsSpinning,
  items,
}: SpinningWheelProps) {
  const controls = useAnimation();
  const [rotation, setRotation] = useState(0);

  const spin = async () => {
    if (isSpinning || items.length === 0) return;

    setIsSpinning(true);
    // At least 5 full spins plus a random amount
    const newRotation = rotation + 1800 + Math.random() * 360;
    setRotation(newRotation);

    await controls.start({
      rotate: newRotation,
      transition: { duration: 4, ease: [0.2, 0, 0.2, 1] }, // Nice custom ease
    });

    setIsSpinning(false);
    onSpinEnd();
  };

  return (
    <div className="relative flex flex-col items-center gap-10">
      <div className="relative h-72 w-72 md:h-96 md:w-96">
        {/* Pointer */}
        <div className="absolute -top-6 left-1/2 z-20 -translate-x-1/2 transform drop-shadow-lg">
          <div
            className="h-10 w-8 bg-red-600"
            style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}
          ></div>
        </div>

        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border-[12px] border-gray-900 shadow-2xl z-10 pointer-events-none"></div>

        <motion.div
          animate={controls}
          initial={{ rotate: 0 }}
          className="relative h-full w-full overflow-hidden rounded-full bg-white shadow-inner"
        >
          {items.map((item, index) => {
            const angle = 360 / items.length;
            const rotate = angle * index;
            const skewY = 90 - angle;

            return (
              <div
                key={index}
                className="absolute h-1/2 w-1/2 origin-bottom-right overflow-hidden"
                style={{
                  transform: `rotate(${rotate}deg) skewY(-${skewY}deg)`,
                  backgroundColor: `hsl(${(index * 360) / items.length}, 75%, 55%)`,
                  border: '1px solid rgba(0,0,0,0.1)',
                }}
              >
                <div
                  className="absolute bottom-0 right-0 h-full w-full origin-bottom-right transform text-white"
                  style={{
                    transform: `skewY(${skewY}deg) rotate(${angle / 2}deg)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingLeft: '60px',
                  }}
                >
                  <span
                    className="whitespace-nowrap font-black text-[10px] md:text-sm uppercase tracking-wider"
                    style={{ transform: 'rotate(90deg)' }}
                  >
                    {item}
                  </span>
                </div>
              </div>
            );
          })}
          {items.length === 0 && (
            <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400 font-bold uppercase tracking-widest">
              Pick Instruments
            </div>
          )}
        </motion.div>

        {/* Center Pin */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-900 rounded-full z-20 shadow-lg border-4 border-gray-800"></div>
      </div>

      <button
        onClick={spin}
        disabled={isSpinning || items.length === 0}
        className="group relative px-12 py-5 bg-red-600 text-white text-3xl font-black rounded-2xl shadow-[0_10px_0_0_#991b1b] hover:shadow-[0_8px_0_0_#991b1b] hover:translate-y-[2px] active:shadow-none active:translate-y-[10px] transition-all disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none uppercase tracking-widest"
      >
        <span className="relative z-10">{isSpinning ? 'Rolling...' : 'SPIN!'}</span>
      </button>
    </div>
  );
}
