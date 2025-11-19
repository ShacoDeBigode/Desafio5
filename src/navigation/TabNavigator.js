import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; 
import MoedasListScreen from '../screens/Currencies/MoedasListScreen';
import FavoritesScreen from '../screens/Currencies/FavoritesScreen';
import ConverterScreen from '../screens/Currencies/ConverterScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Converter"
      screenOptions={({ route }) => ({
        headerShown: false, 
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Moedas') {
            iconName = 'cash';
          } else if (route.name === 'Favoritas') {
            iconName = 'heart';
          } else if (route.name === 'Converter') {
            iconName = 'swap-horizontal';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1e90ff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen 
        name="Moedas" 
        component={MoedasListScreen} 
        options={{ title: 'Moedas' }}
      />
      <Tab.Screen 
        name="Favoritas" 
        component={FavoritesScreen} 
        options={{ title: 'Favoritas' }}
      />
      <Tab.Screen 
        name="Converter" 
        component={ConverterScreen} 
        options={{ title: 'Converter' }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;