import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function AlertCard({ title, ip, severity }) {
  let borderColor = '#f59e0b';

  if (severity === 'CRITICAL') {
    borderColor = '#ef4444';
  } else if (severity === 'LOW') {
    borderColor = '#38bdf8';
  }

  return (
    <View style={[styles.container, { borderLeftColor: borderColor }]}>
      <Text style={styles.title}>Title : {title}</Text>
      <Text style={styles.text}>IP : {ip}</Text>
      <Text style={[styles.severity, { color: borderColor }]}>
        Severity : {severity}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '90%',
    backgroundColor: '#1e293b',
    padding: 20,
    borderRadius: 10,
    borderLeftWidth: 5,
    marginTop: 16,
  },
  title: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  text: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 4,
  },
  severity: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});