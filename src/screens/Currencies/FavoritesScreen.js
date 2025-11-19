import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

const FavoritesScreen = () => {
  const [favoriteCurrencies, setFavoriteCurrencies] = useState([
    { code: 'BRL', name: 'Brazilian Real' },
    { code: 'USD', name: 'United States Dollar' },
    { code: 'EUR', name: 'Euro' },
  ]);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.code}>{item.code}</Text>
      <Text style={styles.name}>{item.name}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Moedas Favoritas ❤️</Text>
      {favoriteCurrencies.length > 0 ? (
        <FlatList
          data={favoriteCurrencies}
          renderItem={renderItem}
          keyExtractor={item => item.code}
        />
      ) : (
        <Text style={styles.emptyText}>
          Você ainda não favoritou nenhuma moeda.
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', margin: 10, color: '#e74c3c' },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  code: { fontWeight: 'bold', fontSize: 16, color: '#333' },
  name: { fontSize: 16, color: '#666' },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#999' }
});

export default FavoritesScreen;