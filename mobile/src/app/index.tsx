import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

import HexMap3D from '@/components/HexMap3D';
import { INITIAL_GAME_STATE } from '@/game/mockData';
import { GameState } from '@/game/types';

/**
 * Turf Wars — Map Prototype (Main Screen)
 * 
 * This is the first real deliverable: an interactive 3D hex map that visualizes
 * the on-chain game state. Because the map is purely a reader of state, we can
 * iterate the visuals and mechanics instantly with mocks, then wire real PDAs + MagicBlock.
 */
export default function TurfWarsMapScreen() {
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [selectedCountyId, setSelectedCountyId] = useState<string | null>(null);

  return (
    <View style={styles.root}>
      <HexMap3D
        gameState={gameState}
        onStateChange={setGameState}
        onSelectCounty={setSelectedCountyId}
        selectedCountyId={selectedCountyId}
      />
      {/* Tiny header bar for identity */}
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>TURF WARS</Text>
        <Text style={styles.headerSub}>Devnet Prototype • 37-county Cryptoverse</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0b0f19',
  },
  headerBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(11,15,25,0.82)',
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 12,
    zIndex: 10,
  },
  headerTitle: {
    color: '#e0f2fe',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 2,
  },
  headerSub: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: '500',
  },
});
