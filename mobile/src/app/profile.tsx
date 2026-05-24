import { Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0b0f19', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ color: '#22c55e', fontSize: 22, fontWeight: '700', marginBottom: 12 }}>PROFILE & HOLDINGS</Text>
      <Text style={{ color: '#64748b', textAlign: 'center' }}>
        Your SKR stake, $TURF balance, tSKR, House & Faction status.{'\n'}
        Full on-chain integration + Session Key UX coming next.
      </Text>
    </View>
  );
}
