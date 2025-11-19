import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Conversor de Moedas 🪙</Text>
      <Text style={styles.subtitle}>
        O App pra você converter qualquer moeda, na hora!
      </Text>
      <Text style={styles.description}>
        Esta é a tela simples descrevendo o objetivo do App. Use o menu lateral (ícone ☰) para navegar.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#666',
    marginBottom: 20,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
  }
});

export default HomeScreen;