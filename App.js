import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import ActivityListScreen from './screens/ActivityList';
import ActivityDetailScreen from './screens/ActivityDetails';
import AddActivityScreen from './screens/AddActivity';
import EditActivityScreen from './screens/EditActivity';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#4CAF50',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Green Activities' }}
        />
        <Stack.Screen 
          name="ActivityList" 
          component={ActivityListScreen}
          options={{ title: 'All Activities' }}
        />
        <Stack.Screen 
          name="ActivityDetail" 
          component={ActivityDetailScreen}
          options={{ title: 'Activity Details' }}
        />
        <Stack.Screen 
          name="AddActivity" 
          component={AddActivityScreen}
          options={{ title: 'Add Activity' }}
        />
        <Stack.Screen 
          name="EditActivity" 
          component={EditActivityScreen}
          options={{ title: 'Edit Activity' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}