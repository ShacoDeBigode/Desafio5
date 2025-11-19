import { API_KEY, API_BASE_URL, SUPPORTED_CODES_URL } from '../utils/constants';

export const fetchSupportedCurrencies = async () => {
  try {
    const response = await fetch(SUPPORTED_CODES_URL);
    const data = await response.json();
    
    if (data.result === 'success') {
      return data.supported_codes; 
    }
    throw new Error(data['error-type'] || 'Falha ao buscar códigos de moedas.');
  } catch (error) {
    console.error("Erro na API (Códigos):", error);
    throw error;
  }
};

export const convertCurrency = async (baseCode, targetCode, amount) => {
  const url = `${API_BASE_URL}${API_KEY}/pair/${baseCode}/${targetCode}/${amount}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.result === 'success') {
      return {
        conversionResult: data.conversion_result,
        conversionRate: data.conversion_rate,
      };
    }
    throw new Error(data['error-type'] || 'Falha na conversão.');
  } catch (error) {
    console.error("Erro na API (Conversão):", error);
    throw error;
  }
};