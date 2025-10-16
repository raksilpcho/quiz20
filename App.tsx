import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import QuizScreen from './src/screens/QuizScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';
import LongestCommonPrefix from './src/screens/LongestCommonPrefix';

export type RootStackParamList = {
  Quiz: undefined;
  Leaderboard: undefined;
  LongestCommonPrefix:undefined;
};


const Stack = createNativeStackNavigator<RootStackParamList>();


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Quiz">
        <Stack.Screen name="Quiz" component={QuizScreen} />
        <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
        <Stack.Screen name="LongestCommonPrefix" component={LongestCommonPrefix} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
