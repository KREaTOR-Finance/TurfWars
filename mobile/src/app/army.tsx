import { Text, View } from 'react-native';

export default function ArmyScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#0b0f19', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ color: '#22c55e', fontSize: 22, fontWeight: '700', marginBottom: 12 }}>ARMY / BARRACKS</Text>
      <Text style={{ color: '#64748b', textAlign: 'center' }}>
        Your undeployed Loyalists and Mercenaries.{'\n'}
        Deploy, Recall, and Command Surge coming in the next build.
      </Text>
    </View>
  );
}
