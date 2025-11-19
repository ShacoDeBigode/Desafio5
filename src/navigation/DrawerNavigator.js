import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from '../screens/HomeScreen';
import AboutScreen from '../screens/AboutScreen';
import TabNavigator from './TabNavigator'; 

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator initialRouteName="Início">
      <Drawer.Screen 
        name="Início" 
        component={HomeScreen} 
        options={{ title: 'Início' }} 
      />
      <Drawer.Screen 
        name="Sobre" 
        component={AboutScreen} 
        options={{ title: 'Sobre' }} 
      />
      <Drawer.Screen 
        name="MoedasPrincipal" 
        component={TabNavigator} 
        options={{ title: 'Moedas' }} 
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;