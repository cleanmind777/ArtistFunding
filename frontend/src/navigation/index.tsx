import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Welcome from '@screens/welcome/Welcome';
import Onboarding from '@screens/onboarding/Onboarding';
import SignIn from '@screens/auth/SignIn';
import SignUp from '@screens/auth/SignUp';
import ChoosePlan from '@screens/plan/ChoosePlan';
import Home from '@screens/home/Home';
import Notifications from '@screens/home/Notifications';
import Profile from '@screens/profile/Profile';
import EditProfile from '@screens/profile/EditProfile';
import PrivacyPolicy from '@screens/profile/PrivacyPolicy';
import Competitions from '@screens/competitions/Competitions';
import CompetitionDetails from '@screens/competitions/CompetitionDetails';
import CompetitionHowItWorks from '@screens/competitions/CompetitionHowItWorks';
import MusicMarket from '@screens/music/MusicMarket';
import ArtistProfile from '@screens/music/ArtistProfile';
import Leaderboard from '@screens/leaderboard/Leaderboard';
import PointsSystem from '@screens/leaderboard/PointsSystem';
import { View, Text } from 'react-native';

export type RootStackParamList = {
  Welcome: undefined;
  Onboarding: undefined;
  Auth: undefined;
  ChoosePlan: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Competitions" component={Competitions} />
      <Tab.Screen name="Music" component={MusicMarket} />
      <Tab.Screen name="Leaderboard" component={Leaderboard} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

const AuthStack = createNativeStackNavigator();
function AuthFlow() {
  return (
    <AuthStack.Navigator>
      <AuthStack.Screen name="SignIn" component={SignIn} />
      <AuthStack.Screen name="SignUp" component={SignUp} />
    </AuthStack.Navigator>
  );
}

export default function RootNavigator() {
  // TODO: Replace with proper auth/first-run checks
  const isFirstRun = false;
  const isLoggedIn = false;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isFirstRun ? (
        <Stack.Screen name="Onboarding" component={Onboarding} />
      ) : !isLoggedIn ? (
        <>
          <Stack.Screen name="Welcome" component={Welcome} />
          <Stack.Screen name="Auth" component={AuthFlow} />
          <Stack.Screen name="ChoosePlan" component={ChoosePlan} />
          <Stack.Screen name="Main" component={MainTabs} />
        </>
      ) : (
        <Stack.Screen name="Main" component={MainTabs} />
      )}
    </Stack.Navigator>
  );
}

