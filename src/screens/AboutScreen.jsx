import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ℹ️ About Screen</Text>
      <Text style={styles.subText}>This is a demo app</Text>
      <Text style={styles.version}>Version 1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff3e0',
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e65100',
  },
  subText: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  version: {
    fontSize: 14,
    color: '#999',
    marginTop: 20,
  },
});

export default AboutScreen;