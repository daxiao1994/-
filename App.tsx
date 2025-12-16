
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './components/Scene';
import Overlay from './components/Overlay';

const App: React.FC = () => {
  return (
    <div className="w-full h-screen bg-[#010a08] relative">
      <Overlay />
      
      <Canvas
        shadows
        gl={{ 
          antialias: true, 
          toneMapping: 3, // ACESFilmicToneMapping
          outputColorSpace: 'srgb'
        }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      {/* Loading State Placeholder */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center bg-[#010a08] z-50">
          <div className="text-[#d4af37] text-xs tracking-[0.5em] uppercase animate-pulse">
            Calibrating Atmosphere...
          </div>
        </div>
      }>
      </Suspense>
    </div>
  );
};

export default App;
