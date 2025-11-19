import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker'; 
import { convertCurrency, fetchSupportedCurrencies } from '../../api/currencyApi';

const ConverterScreen = () => {
  const [amount, setAmount] = useState('1.00'); 
  const [fromCurrency, setFromCurrency] = useState('BRL'); 
  const [toCurrency, setToCurrency] = useState('USD'); 
  
  const [conversionResult, setConversionResult] = useState(null); 
  const [rate, setRate] = useState(null); 
  
  const [loading, setLoading] = useState(false);
  const [currencies, setCurrencies] = useState([]); 

  useEffect(() => {
    const loadCurrencies = async () => {
      try {
        const codes = await fetchSupportedCurrencies();
        setCurrencies(codes.map(([code, name]) => ({ code, name })));
      } catch (e) {
        Alert.alert("Ops!", "Não foi possível carregar as moedas. Verifique sua chave API e conexão.");
      }
    };
    loadCurrencies();
  }, []);

  const handleConvert = async () => {
    const parsedAmount = parseFloat(amount.replace(',', '.'));

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Atenção', 'Por favor, insira um valor numérico válido.');
      return;
    }
    if (fromCurrency === toCurrency) {
      setConversionResult(parsedAmount.toFixed(2));
      setRate(1);
      return;
    }

    setLoading(true);
    setConversionResult(null);
    setRate(null);

    try {
      const result = await convertCurrency(fromCurrency, toCurrency, parsedAmount);
      
      setConversionResult(result.conversionResult.toFixed(4)); 
      setRate(result.conversionRate.toFixed(6)); 

    } catch (error) {
      Alert.alert("Erro na Conversão", `Não deu para converter: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Converter Moeda</Text>
      
      <Text style={styles.label}>Moeda Origem</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={fromCurrency}
          onValueChange={(itemValue) => setFromCurrency(itemValue)}
          enabled={!loading}
        >
          {currencies.map((c) => (
            <Picker.Item key={c.code} label={`${c.name} (${c.code})`} value={c.code} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Moeda Destino</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={toCurrency}
          onValueChange={(itemValue) => setToCurrency(itemValue)}
          enabled={!loading}
        >
          {currencies.map((c) => (
            <Picker.Item key={c.code} label={`${c.name} (${c.code})`} value={c.code} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Valor</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        placeholder="1.00"
      />
      
      <Button 
        title={"Calcular Conversão"}
        onPress={handleConvert} 
        disabled={loading || currencies.length === 0}
        color="#1e90ff"
      />

      {loading && <ActivityIndicator size="large" color="#1e90ff" style={{ marginTop: 20 }} />}

      {conversionResult && !loading && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>
            {parseFloat(amount).toFixed(2)} em **{fromCurrency}** equivale a: 
          </Text>
          <Text style={styles.conversionValue}>
            {conversionResult} em **{toCurrency}**
          </Text>
          <Text style={styles.rateText}>
            Taxa de conversão utilizada: **{rate}**
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  label: { fontSize: 16, fontWeight: '600', marginTop: 15, marginBottom: 5, color: '#555' },
  pickerContainer: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff', overflow: 'hidden', marginBottom: 10, },
  input: { height: 45, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 15, fontSize: 18, backgroundColor: '#fff', marginBottom: 20, },
  resultContainer: { marginTop: 30, padding: 20, borderRadius: 10, backgroundColor: '#e6f7ff', borderLeftWidth: 5, borderLeftColor: '#1e90ff', },
  resultText: { fontSize: 16, color: '#333' },
  conversionValue: { fontSize: 28, fontWeight: '900', marginVertical: 8, color: '#0056b3' },
  rateText: { fontSize: 14, color: '#666', marginTop: 5 },
});

export default ConverterScreen;