
import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from './Store';
import { TreeState } from '../types';
import { COLORS, SETTINGS } from '../constants';

const MorphingTree: React.FC = () => {
  const treeState = useStore((state) => state.state);
  
  // Refs for Instanced Meshes
  const leavesRef = useRef<THREE.InstancedMesh>(null!);
  const ornamentsRef = useRef<THREE.InstancedMesh>(null!);
  const lightsRef = useRef<THREE.InstancedMesh>(null!);

  // Dummy object for matrix calculations
  const tempObject = new THREE.Object3D();
  const tempColor = new THREE.Color();

  // 1. Pre-calculate the Dual Position System
  const { leaves, ornaments, festiveLights } = useMemo(() => {
    const leafData = [];
    const ornData = [];
    const lightData = [];

    // --- LEAVES (Needles) ---
    for (let i = 0; i < SETTINGS.PARTICLE_COUNT; i++) {
      // Tree Position (Conical Spiral)
      const t = i / SETTINGS.PARTICLE_COUNT;
      const height = t * SETTINGS.TREE_HEIGHT;
      const radius = (1 - t) * SETTINGS.TREE_RADIUS;
      const angle = t * Math.PI * 40 + (Math.random() * 0.5); // Tight spiral
      
      const tx = Math.cos(angle) * radius * (0.8 + Math.random() * 0.4);
      const ty = height - SETTINGS.TREE_HEIGHT / 2;
      const tz = Math.sin(angle) * radius * (0.8 + Math.random() * 0.4);

      // Scatter Position (Sphere)
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const dist = SETTINGS.SCATTER_RADIUS * (0.3 + Math.random() * 0.7);
      
      const sx = dist * Math.sin(phi) * Math.cos(theta);
      const sy = dist * Math.sin(phi) * Math.sin(theta);
      const sz = dist * Math.cos(phi);

      leafData.push({
        treePos: new THREE.Vector3(tx, ty, tz),
        scatterPos: new THREE.Vector3(sx, sy, sz),
        currentPos: new THREE.Vector3(sx, sy, sz),
        rotation: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, 0),
        scale: 0.05 + Math.random() * 0.1,
        phase: Math.random() * Math.PI * 2
      });
    }

    // --- ORNAMENTS (Balls) ---
    for (let i = 0; i < SETTINGS.DECORATION_COUNT; i++) {
      const t = i / SETTINGS.DECORATION_COUNT;
      const height = t * SETTINGS.TREE_HEIGHT * 0.95;
      const radius = (1 - t) * SETTINGS.TREE_RADIUS * 0.95;
      const angle = t * Math.PI * 15 + Math.random() * 2;
      
      const tx = Math.cos(angle) * radius;
      const ty = height - SETTINGS.TREE_HEIGHT / 2;
      const tz = Math.sin(angle) * radius;

      const sx = (Math.random() - 0.5) * SETTINGS.SCATTER_RADIUS * 1.5;
      const sy = (Math.random() - 0.5) * SETTINGS.SCATTER_RADIUS * 1.5;
      const sz = (Math.random() - 0.5) * SETTINGS.SCATTER_RADIUS * 1.5;

      ornData.push({
        treePos: new THREE.Vector3(tx, ty, tz),
        scatterPos: new THREE.Vector3(sx, sy, sz),
        currentPos: new THREE.Vector3(sx, sy, sz),
        scale: 0.15 + Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2
      });
    }

    // --- FESTIVE LIGHTS (Emissive dots) ---
    for (let i = 0; i < 200; i++) {
        const t = Math.random();
        const height = t * SETTINGS.TREE_HEIGHT;
        const radius = (1 - t) * SETTINGS.TREE_RADIUS;
        const angle = Math.random() * Math.PI * 2;
        
        const tx = Math.cos(angle) * radius * 1.05;
        const ty = height - SETTINGS.TREE_HEIGHT / 2;
        const tz = Math.sin(angle) * radius * 1.05;

        const sx = (Math.random() - 0.5) * SETTINGS.SCATTER_RADIUS * 2;
        const sy = (Math.random() - 0.5) * SETTINGS.SCATTER_RADIUS * 2;
        const sz = (Math.random() - 0.5) * SETTINGS.SCATTER_RADIUS * 2;

        lightData.push({
            treePos: new THREE.Vector3(tx, ty, tz),
            scatterPos: new THREE.Vector3(sx, sy, sz),
            currentPos: new THREE.Vector3(sx, sy, sz),
            phase: Math.random() * Math.PI * 2
        });
    }

    return { leaves: leafData, ornaments: ornData, festiveLights: lightData };
  }, []);

  // Animation Loop
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const isTree = treeState === TreeState.TREE_SHAPE;

    // --- Animate Leaves ---
    leaves.forEach((leaf, i) => {
      const target = isTree ? leaf.treePos : leaf.scatterPos;
      
      // Smooth interpolation with jitter
      const speed = SETTINGS.MORPH_SPEED + (i % 10) * 0.001;
      leaf.currentPos.lerp(target, speed);
      
      // Floating effect in scattered mode
      if (!isTree) {
        leaf.currentPos.x += Math.sin(time + leaf.phase) * 0.005;
        leaf.currentPos.y += Math.cos(time + leaf.phase) * 0.005;
      }

      tempObject.position.copy(leaf.currentPos);
      tempObject.rotation.set(
        leaf.rotation.x + time * 0.1,
        leaf.rotation.y + time * 0.2,
        0
      );
      tempObject.scale.setScalar(leaf.scale);
      tempObject.updateMatrix();
      leavesRef.current.setMatrixAt(i, tempObject.matrix);
      
      // Color variation
      const mixFactor = Math.sin(time + leaf.phase) * 0.5 + 0.5;
      tempColor.set(COLORS.EMERALD_DEEP).lerp(new THREE.Color(COLORS.EMERALD_BRIGHT), mixFactor);
      leavesRef.current.setColorAt(i, tempColor);
    });
    leavesRef.current.instanceMatrix.needsUpdate = true;
    if (leavesRef.current.instanceColor) leavesRef.current.instanceColor.needsUpdate = true;

    // --- Animate Ornaments ---
    ornaments.forEach((orn, i) => {
      const target = isTree ? orn.treePos : orn.scatterPos;
      orn.currentPos.lerp(target, SETTINGS.MORPH_SPEED * 1.2);

      tempObject.position.copy(orn.currentPos);
      tempObject.scale.setScalar(orn.scale);
      tempObject.updateMatrix();
      ornamentsRef.current.setMatrixAt(i, tempObject.matrix);
    });
    ornamentsRef.current.instanceMatrix.needsUpdate = true;

    // --- Animate Lights ---
    festiveLights.forEach((light, i) => {
        const target = isTree ? light.treePos : light.scatterPos;
        light.currentPos.lerp(target, SETTINGS.MORPH_SPEED * 1.5);

        tempObject.position.copy(light.currentPos);
        const pulse = Math.sin(time * 3 + light.phase) * 0.5 + 0.5;
        tempObject.scale.setScalar(0.05 * pulse);
        tempObject.updateMatrix();
        lightsRef.current.setMatrixAt(i, tempObject.matrix);
    });
    lightsRef.current.instanceMatrix.needsUpdate = true;

    // Slow rotation of the whole group when in tree mode
    if (isTree) {
      leavesRef.current.rotation.y += delta * SETTINGS.ROTATION_SPEED;
      ornamentsRef.current.rotation.y += delta * SETTINGS.ROTATION_SPEED;
      lightsRef.current.rotation.y += delta * SETTINGS.ROTATION_SPEED;
    } else {
        // Reset rotation slowly
        leavesRef.current.rotation.y *= 0.95;
        ornamentsRef.current.rotation.y *= 0.95;
        lightsRef.current.rotation.y *= 0.95;
    }
  });

  return (
    <group>
      {/* The Leaves */}
      <instancedMesh ref={leavesRef} args={[undefined, undefined, SETTINGS.PARTICLE_COUNT]}>
        <boxGeometry args={[0.2, 0.6, 0.05]} />
        <meshStandardMaterial 
          roughness={0.2} 
          metalness={0.8} 
          emissive={COLORS.EMERALD_DEEP} 
          emissiveIntensity={0.2} 
        />
      </instancedMesh>

      {/* The Ornaments */}
      <instancedMesh ref={ornamentsRef} args={[undefined, undefined, SETTINGS.DECORATION_COUNT]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial 
          color={COLORS.GOLD_METALLIC} 
          roughness={0.05} 
          metalness={1} 
          envMapIntensity={2}
        />
      </instancedMesh>

      {/* Festive Glow Lights */}
      <instancedMesh ref={lightsRef} args={[undefined, undefined, 200]}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial 
            color={COLORS.WHITE_GLOW} 
            emissive={COLORS.GOLD_BRIGHT} 
            emissiveIntensity={10} 
          />
      </instancedMesh>

      {/* Star at the top */}
      {treeState === TreeState.TREE_SHAPE && (
          <mesh position={[0, SETTINGS.TREE_HEIGHT / 2 + 0.5, 0]}>
              <octahedronGeometry args={[0.6, 0]} />
              <meshStandardMaterial 
                color={COLORS.GOLD_BRIGHT} 
                emissive={COLORS.GOLD_BRIGHT} 
                emissiveIntensity={15} 
              />
          </mesh>
      )}
    </group>
  );
};

export default MorphingTree;
