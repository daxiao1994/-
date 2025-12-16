
import React from 'react';
import { PerspectiveCamera, Environment, Float, Stars, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { COLORS } from '../constants';
import MorphingTree from './MorphingTree';

const Scene: React.FC = () => {
  return (
    <>
      <color attach="background" args={[COLORS.BACKGROUND]} />
      
      <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={40} />
      
      {/* Lighting Architecture */}
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color={COLORS.GOLD_BRIGHT} />
      <pointLight position={[-10, 5, -5]} intensity={0.5} color={COLORS.EMERALD_BRIGHT} />
      <spotLight 
        position={[0, 15, 0]} 
        angle={0.3} 
        penumbra={1} 
        intensity={2} 
        castShadow 
        color={COLORS.WHITE_GLOW}
      />

      {/* Atmospheric elements */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <MorphingTree />
      </Float>

      <Environment preset="night" />
      
      <ContactShadows 
        opacity={0.4} 
        scale={20} 
        blur={2.4} 
        far={10} 
        resolution={256} 
        color={COLORS.EMERALD_DEEP} 
      />

      {/* Post Processing for the "Luxury" feel */}
      <EffectComposer disableNormalPass>
        <Bloom 
          luminanceThreshold={0.4} 
          mipmapBlur 
          intensity={1.2} 
          radius={0.4} 
        />
        <ChromaticAberration offset={[0.0005, 0.0005]} />
        <Noise opacity={0.03} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </>
  );
};

export default Scene;
