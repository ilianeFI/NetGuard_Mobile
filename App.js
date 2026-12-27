import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable,FlatList} from 'react-native';
import AlertCard from './src/components/AlertCard';

const Mocks_Alerts = [
  { id: 1, ip: '192.0.2.12', severity: 'LOW', title: 'Application web' },
  { id: 2, ip: '198.51.100.9', severity: 'HIGH', title: 'Trafic HTTP non chiffré' },
  { id: 3, ip: '203.0.113.11', severity: 'CRITICAL', title: 'Activité réseau suspecte' },
  { id: 4, ip: '192.0.2.45', severity: 'MEDIUM', title: 'Nombreux ports sollicités' },
  { id: 5, ip: '198.51.100.27', severity: 'HIGH', title: 'Tentatives de connexion répétées' },
  { id: 6, ip: '203.0.113.62', severity: 'LOW', title: 'Connexion à un service inconnu' },
  { id: 7, ip: '192.0.2.103', severity: 'CRITICAL', title: 'Suspicion d’exfiltration de données' },
  { id: 8, ip: '198.51.100.88', severity: 'MEDIUM', title: 'Pic inhabituel de trafic' },
];

export default function App() {
  const [isCapturing, setIsCapturing] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Bonsoir Iliane</Text>

      {/* Couleur dynamique : vert si actif, gris si en attente */}
      <Text
        style={[
          styles.status,
          { color: isCapturing ? '#22c55e' : '#94a3b8' },
        ]}
      >
        {isCapturing ? '● Capture active' : '○ En attente'}
      </Text>

      {/* Bouton dynamique : rouge pour arrêter, bleu pour démarrer */}
      <Pressable
        onPress={() => setIsCapturing(!isCapturing)}
        style={[
          styles.button,
          { backgroundColor: isCapturing ? '#ef4444' : '#0284c7' },
        ]}
      >
        <Text style={styles.buttonText}>
          {isCapturing ? 'Arrêter la capture' : 'Démarrer la capture'}
        </Text>
      </Pressable>
        <FlatList data={Mocks_Alerts} keyExtractor={(item)=>item.id.toString()} renderItem={({item})=>(<AlertCard title={item.title} ip={item.ip} severity={item.severity}>
        </AlertCard>)}></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#38bdf8',
    marginBottom: 8,
  },
  status: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});