import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre o App</Text>
      <Text style={styles.paragraph}>
        Esta é a interface simples contendo o 'about' do App.
      </Text>
      <Text style={styles.paragraph}>
        Este App foi construído utilizando a API exchangerate-api.com para cotação atualizada.
      </Text>
      <Text style={styles.version}>
        Versão 1.0.0
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1e90ff',
  },
  paragraph: {
    fontSize: 16,
    marginBottom: 15,
    lineHeight: 24,
    color: '#444',
  },
  version: {
    marginTop: 30,
    fontSize: 12,
    color: '#aaa',
    textAlign: 'center',
  }
});

export default AboutScreen;