import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { fetchSupportedCurrencies } from '../../api/currencyApi';


const MoedasListScreen = () => {
  const [currencies, setCurrencies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCurrencies = async () => {
      try {
        
        const codes = await fetchSupportedCurrencies(); 
        setCurrencies(codes);
      } catch (e) {
        Alert.alert("Erro", "Não foi possível carregar a lista de moedas.");
      } finally {
        setLoading(false);
      }
    };
    loadCurrencies();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1e90ff" />
        <Text>Carregando Moedas...</Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.code}>{item[0]}</Text>
      <Text style={styles.name}>{item[1]}</Text>
    </View>
  );

  return (
    <FlatList
      data={currencies}
      renderItem={renderItem}
      keyExtractor={item => item[0]}
      style={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 10, backgroundColor: '#fff' },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  code: { fontWeight: 'bold', fontSize: 16, color: '#1e90ff' },
  name: { fontSize: 16, color: '#333' }
});

export default MoedasListScreen;