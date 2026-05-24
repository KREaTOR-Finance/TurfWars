/**
 * Turf Wars 3D Hex Map — Mobile-First with Gesture Controls
 *
 * Priority implementation: Proper pan/orbit, pinch zoom, and tilt
 * so the map feels excellent on real Seeker/Android devices.
 */

import React, { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Canvas, useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';

import { GameState, County, HouseId, getTotalTroops } from '../game/types';
import { simulateCheckpoint, getCounty } from '../game/mockData';

interface HexMap3DProps {
  gameState: GameState;
  onStateChange: (newState: GameState) => void;
  onSelectCounty: (countyId: string | null) => void;
  selectedCountyId: string | null;
}

const HEX_SIZE = 0.82;

function axialToWorld(q: number, r: number): [number, number] {
  const x = HEX_SIZE * 1.5 * q;
  const z = HEX_SIZE * Math.sqrt(3) * (r + q * 0.5);
  return [x, z];
}

function HouseColor(houseId: HouseId | null, isCapital: boolean): string {
  if (!houseId) return '#4A5568';
  const colors: Record<HouseId, string> = {
    aethel: '#A8D5FF',
    cinder: '#FF8A5B',
    vesper: '#7DD3C0',
    aurelian: '#F4D35E',
  };
  return colors[houseId] || '#888888';
}

interface HexPillarProps {
  county: County;
  isSelected: boolean;
  onSelect: (id: string) => void;
  isInConflict?: boolean;
}

function HexPillar({ county, isSelected, onSelect, isInConflict }: HexPillarProps & { isInConflict?: boolean }) {
  const [x, z] = useMemo(() => axialToWorld(county.q, county.r), [county.q, county.r]);
  const total = getTotalTroops(county);
  const height = Math.max(0.35, Math.min(2.8, 0.35 + Math.log10(total + 1) * 0.55));

  const color = HouseColor(county.owner, county.isCapital);
  const emissive = isSelected ? 0x334455 : (county.isCapital ? 0x221100 : 0x000000);

  // Dynamic emissive intensity for VFX
  const baseIntensity = isSelected ? 0.85 : (county.isCapital ? 0.4 : 0.06);
  const pulse = isInConflict ? (Math.sin(Date.now() / 280) * 0.25 + 0.75) : 1.0;

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(county.id);
  }, [county.id, onSelect]);

  return (
    <group position={[x, height / 2, z]}>
      <mesh onClick={handleClick}>
        <cylinderGeometry args={[HEX_SIZE, HEX_SIZE * 0.92, height, 6, 1, false]} />
        <meshLambertMaterial 
          color={color} 
          emissive={emissive}
          emissiveIntensity={baseIntensity * pulse}
        />
      </mesh>
      <mesh position={[0, height / 2 + 0.01, 0]} onClick={handleClick}>
        <cylinderGeometry args={[HEX_SIZE * 0.96, HEX_SIZE * 0.9, 0.08, 6]} />
        <meshLambertMaterial color={county.isCapital ? '#ffffff' : '#f0f0f0'} />
      </mesh>
      {isSelected && (
        <mesh position={[0, height / 2 + 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[HEX_SIZE * 1.08, HEX_SIZE * 1.18, 6]} />
          <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

interface SceneProps {
  counties: County[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  activeDecreeTargetId?: string | null;
}

function Scene({ counties, selectedId, onSelect, activeDecreeTargetId }: SceneProps) {
  // Calculate conflict zone for VFX
  const conflictIds = React.useMemo(() => {
    if (!activeDecreeTargetId) return new Set<string>();
    const target = counties.find(c => c.id === activeDecreeTargetId);
    if (!target) return new Set<string>();

    const ids = new Set<string>([activeDecreeTargetId]);

    // Add adjacent counties (simple axial distance <= 1)
    counties.forEach(c => {
      const dq = c.q - target.q;
      const dr = c.r - target.r;
      if (Math.abs(dq) <= 1 && Math.abs(dr) <= 1 && Math.abs(dq + dr) <= 1) {
        ids.add(c.id);
      }
    });
    return ids;
  }, [counties, activeDecreeTargetId]);

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[12, 18, -8]} intensity={0.95} />
      <pointLight position={[-10, 6, 14]} intensity={0.4} color="#aaccff" />

      {counties.map((county) => (
        <HexPillar
          key={county.id}
          county={county}
          isSelected={county.id === selectedId}
          onSelect={onSelect}
          isInConflict={conflictIds.has(county.id)}
        />
      ))}

      <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[38, 38]} />
        <meshLambertMaterial color="#1a1f2e" transparent opacity={0.75} />
      </mesh>
    </>
  );
}

// === Mobile Gesture Camera Controller ===
function CameraController() {
  const { camera } = useThree();

  const azimuth = useSharedValue(0.9);
  const polar = useSharedValue(1.15);
  const radius = useSharedValue(17);

  const target = React.useRef(new THREE.Vector3(0, 0, 0)).current;

  useFrame(() => {
    const x = radius.value * Math.sin(polar.value) * Math.sin(azimuth.value);
    const y = radius.value * Math.cos(polar.value);
    const z = radius.value * Math.sin(polar.value) * Math.cos(azimuth.value);

    camera.position.set(x, y, z);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
  });

  if (__DEV__) {
    // @ts-ignore
    globalThis.__turfCamera = { azimuth, polar, radius };
  }

  return null;
}

export default function HexMap3D({ 
  gameState, 
  onStateChange, 
  onSelectCounty, 
  selectedCountyId 
}: HexMap3DProps) {
  const { counties, houses, activeDecree, player, tick, nextCheckpointAt } = gameState;

  const selectedCounty = selectedCountyId ? getCounty(gameState, selectedCountyId) : null;

  const handleSelect = useCallback((id: string) => {
    onSelectCounty(id);
  }, [onSelectCounty]);

  const handleSimulateCheckpoint = useCallback(() => {
    const next = simulateCheckpoint(gameState);
    onStateChange(next);
  }, [gameState, onStateChange]);

  const minutesToNext = Math.max(0, Math.floor((nextCheckpointAt - Date.now()) / 60000));
  const selectedTotal = selectedCounty ? getTotalTroops(selectedCounty) : 0;

  // === GESTURES ===
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      'worklet';
      const cam = (globalThis as any).__turfCamera;
      if (!cam) return;

      cam.azimuth.value += event.translationX * 0.005;
      cam.polar.value = Math.max(
        0.45,
        Math.min(1.55, cam.polar.value - event.translationY * 0.004)
      );
    });

  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      'worklet';
      const cam = (globalThis as any).__turfCamera;
      if (!cam) return;

      const newR = cam.radius.value / event.scale;
      cam.radius.value = Math.max(6, Math.min(32, newR));
    });

  const composed = Gesture.Simultaneous(panGesture, pinchGesture);

  return (
    <View style={styles.container}>
      <GestureDetector gesture={composed}>
        <View style={styles.canvasWrap}>
          <Canvas
            camera={{ position: [0, 12, 16], fov: 50 }}
            style={{ backgroundColor: '#0b0f19' }}
            gl={{ antialias: true, alpha: false }}
          >
            <Scene 
              counties={counties} 
              selectedId={selectedCountyId} 
              onSelect={handleSelect}
              activeDecreeTargetId={gameState.activeDecree?.targetCountyId}
            />
            <CameraController />
          </Canvas>
        </View>
      </GestureDetector>

      {/* Overlays */}
      <View style={styles.floatingControls}>
        <Pressable style={styles.simBtn} onPress={handleSimulateCheckpoint}>
          <Text style={styles.simBtnText}>SIMULATE 6H CHECKPOINT</Text>
        </Pressable>
        <Text style={styles.tickText}>
          Tick #{tick} • Next in ~{minutesToNext}m
        </Text>
      </View>

      {activeDecree && (
        <View style={styles.decreeBanner}>
          <Text style={styles.decreeText}>
            ⚔️ {houses[activeDecree.houseId].name} OFFENSIVE on {activeDecree.targetName}
          </Text>
          <Text style={styles.decreeSub}>
            {Math.floor((activeDecree.endsAt - Date.now()) / 3600000)}h left • {activeDecree.votesFor.toLocaleString()} $TURF voted
          </Text>
        </View>
      )}

      {/* Bottom Panel */}
      <ScrollView style={styles.panel} contentContainerStyle={{ paddingBottom: 24 }}>
        {selectedCounty ? (
          <View style={styles.selectedCard}>
            <View style={styles.selectedHeader}>
              <Text style={styles.countyName}>{selectedCounty.name}</Text>
              <Text style={[styles.ownerPill, { 
                backgroundColor: HouseColor(selectedCounty.owner, selectedCounty.isCapital) + '22',
                color: '#fff'
              }]}>
                {selectedCounty.owner ? houses[selectedCounty.owner].name : 'NEUTRAL'}
              </Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statNum}>{selectedCounty.troops.loyalists.toLocaleString()}</Text>
                <Text style={styles.statLabel}>Loyalists</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNum}>{selectedCounty.troops.mercenaries.toLocaleString()}</Text>
                <Text style={styles.statLabel}>Mercenaries</Text>
              </View>
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: '#F4D35E' }]}>{selectedTotal.toLocaleString()}</Text>
                <Text style={styles.statLabel}>Total Power</Text>
              </View>
            </View>

            {selectedCounty.isCapital && <Text style={styles.capitalNote}>★ CAPITAL — +50% Last Stand</Text>}
            {selectedCounty.isGenesis && <Text style={styles.genesisNote}>GENESIS — Uncapturable loyalist source</Text>}

            <View style={styles.actionRow}>
              <Pressable style={styles.actionBtn} onPress={() => alert('Deploy coming soon')}>
                <Text style={styles.actionText}>DEPLOY 500</Text>
              </Pressable>
              <Pressable style={[styles.actionBtn, styles.recallBtn]} onPress={() => alert('Recall coming soon')}>
                <Text style={styles.actionText}>RECALL</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <View style={styles.hint}>
            <Text style={styles.hintText}>Drag to orbit • Pinch to zoom • Tap hexes</Text>
          </View>
        )}

        <View style={styles.legend}>
          <Text style={styles.legendTitle}>HOUSES</Text>
          {Object.values(houses).map(h => (
            <View key={h.id} style={styles.legendRow}>
              <View style={[styles.colorSwatch, { backgroundColor: h.color }]} />
              <Text style={styles.legendName}>{h.name}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' },
  canvasWrap: { height: 380, position: 'relative', backgroundColor: '#0b0f19' },
  floatingControls: {
    position: 'absolute', top: 12, right: 12, alignItems: 'flex-end', gap: 6,
  },
  simBtn: { backgroundColor: '#22c55e', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  simBtnText: { color: '#000', fontWeight: '700', fontSize: 12 },
  tickText: { color: '#94a3b8', fontSize: 11, fontWeight: '600' },
  decreeBanner: {
    position: 'absolute', bottom: 10, left: 10, right: 10,
    backgroundColor: 'rgba(15,23,42,0.92)', borderRadius: 8, padding: 8,
    borderLeftWidth: 4, borderLeftColor: '#f43f5e',
  },
  decreeText: { color: '#f43f5e', fontWeight: '700', fontSize: 13 },
  decreeSub: { color: '#cbd5e1', fontSize: 11, marginTop: 2 },
  panel: { flex: 1, backgroundColor: '#0f1623' },
  selectedCard: {
    backgroundColor: '#1a2333', margin: 12, borderRadius: 12, padding: 14,
    borderWidth: 1, borderColor: '#334155',
  },
  selectedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  countyName: { color: '#f1f5f9', fontSize: 18, fontWeight: '700' },
  ownerPill: { fontSize: 11, paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 16, marginVertical: 8 },
  stat: { flex: 1, alignItems: 'center' },
  statNum: { color: '#e0f2fe', fontSize: 20, fontWeight: '700' },
  statLabel: { color: '#64748b', fontSize: 11, marginTop: 2 },
  capitalNote: { color: '#f4d35e', fontSize: 12, marginTop: 6, fontWeight: '600' },
  genesisNote: { color: '#7dd3c0', fontSize: 12, marginTop: 6, fontWeight: '600' },
  actionRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  actionBtn: { flex: 1, backgroundColor: '#3b82f6', padding: 11, borderRadius: 8, alignItems: 'center' },
  recallBtn: { backgroundColor: '#475569' },
  actionText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  hint: { padding: 18, alignItems: 'center' },
  hintText: { color: '#64748b', fontStyle: 'italic', textAlign: 'center' },
  legend: { marginHorizontal: 14, marginTop: 8, backgroundColor: '#1a2333', borderRadius: 10, padding: 12 },
  legendTitle: { color: '#64748b', fontSize: 11, marginBottom: 8, letterSpacing: 1 },
  legendRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5, gap: 8 },
  colorSwatch: { width: 16, height: 16, borderRadius: 3 },
  legendName: { color: '#e2e8f0', fontWeight: '600', flex: 1 },
  globalStats: { margin: 14, backgroundColor: '#1a2333', borderRadius: 10, padding: 12 },
  globalTitle: { color: '#64748b', fontSize: 11, marginBottom: 4 },
  globalLine: { color: '#cbd5e1', fontSize: 13, marginVertical: 1 },
  footerNote: { textAlign: 'center', color: '#475569', fontSize: 10, marginTop: 12, marginBottom: 30 },
});
