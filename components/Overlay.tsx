
import React from 'react';
import { useStore } from './Store';
import { TreeState } from '../types';

const Overlay: React.FC = () => {
  const { state, toggleState } = useStore();

  return (
    <div className="fixed inset-0 pointer-events-none flex flex-col justify-between p-8 md:p-12 z-10">
      {/* Top Section */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-light tracking-[0.2em] text-[#d4af37] uppercase">
            Arix Signature
          </h1>
          <p className="text-sm md:text-base tracking-[0.4em] text-[#d4af37]/60 font-medium">
            INTERACTIVE EXPERIENCE
          </p>
        </div>
        <div className="hidden md:block text-right">
          <span className="text-xs tracking-[0.2em] text-[#d4af37]/40 uppercase">
            Est. 2024
          </span>
        </div>
      </div>

      {/* Middle Hint */}
      <div className="flex-1 flex items-center justify-center opacity-0 animate-pulse transition-opacity duration-1000">
          <span className="text-[#d4af37]/20 text-xs tracking-[1em] uppercase">Scroll to explore</span>
      </div>

      {/* Bottom Controls */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="max-w-xs space-y-4">
          <p className="text-sm leading-relaxed text-[#d4af37]/80 italic">
            "A metamorphosis of light and matter, where chaos finds its architectural soul."
          </p>
          <div className="h-[1px] w-12 bg-[#d4af37]/40" />
        </div>

        <button
          onClick={toggleState}
          className="pointer-events-auto group relative px-8 py-4 bg-transparent border border-[#d4af37]/30 hover:border-[#d4af37] transition-all duration-500 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#d4af37] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          <span className="relative z-10 text-sm tracking-[0.3em] uppercase group-hover:text-[#00241b] transition-colors duration-500">
            {state === TreeState.SCATTERED ? 'Assemble Tree' : 'Scatter Particles'}
          </span>
        </button>
      </div>

      {/* Decorative Frame Elements */}
      <div className="absolute top-0 left-0 w-24 h-24 border-l border-t border-[#d4af37]/20 m-6 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-24 h-24 border-r border-b border-[#d4af37]/20 m-6 pointer-events-none" />
    </div>
  );
};

export default Overlay;
