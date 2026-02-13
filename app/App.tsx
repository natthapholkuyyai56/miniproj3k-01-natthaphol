import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import AddScreen from './screens/AddScreen';
import DeleteScreen from './screens/DeleteScreen';
import HomeScreen from './screens/HomeScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    
      <Stack.Navigator 
        screenOptions={{
          headerStyle: { backgroundColor: '#2196F3' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'My Gallery' }} />
        <Stack.Screen name="Add" component={AddScreen} options={{ title: 'Add New Item' }} />
        <Stack.Screen name="Delete" component={DeleteScreen} options={{ title: 'Manage Storage' }} />
      </Stack.Navigator>
    
  );
}