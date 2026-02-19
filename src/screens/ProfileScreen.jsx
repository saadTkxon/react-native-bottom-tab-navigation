import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>👤 Profile Screen</Text>
      <Text style={styles.subText}>Your profile details here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e3f2fd',
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976d2',
  },
  subText: {
    fontSize: 16,
    color: '#555',
    marginTop: 10,
  },
});

export default ProfileScreen;