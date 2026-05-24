import { Text, View } from 'react-native';

export default function ParliamentScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0b0f19', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ color: '#22c55e', fontSize: 22, fontWeight: '700', marginBottom: 12 }}>PARLIAMENT</Text>
      <Text style={{ color: '#64748b', textAlign: 'center' }}>
        Active Decrees • Voting • Rebuttals{'\n'}
        Full decree system and faction politics coming soon.
      </Text>
    </View>
  );
}
