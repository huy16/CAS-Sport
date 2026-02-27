import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Theme } from '../constants/Theme';
import { Home, Activity, Trophy, User } from 'lucide-react-native';

import HomeScreen from '../screens/HomeScreen';
import TrackingScreen from '../screens/TrackingScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const NavigationTheme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        background: Theme.colors.background,
    },
};

export default function RootNavigator() {
    return (
        <NavigationContainer theme={NavigationTheme}>
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: Theme.colors.card,
                        borderTopColor: Theme.colors.border,
                        borderTopWidth: 1,
                        elevation: 0,
                        height: 60,
                        paddingBottom: 8,
                        paddingTop: 8,
                    },
                    tabBarActiveTintColor: Theme.colors.primary,
                    tabBarInactiveTintColor: Theme.colors.textMuted,
                }}
            >
                <Tab.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => <Home color={color} size={size} />
                    }}
                />
                <Tab.Screen
                    name="Track"
                    component={TrackingScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => <Activity color={color} size={size} />
                    }}
                />
                <Tab.Screen
                    name="Leaderboard"
                    component={LeaderboardScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => <Trophy color={color} size={size} />
                    }}
                />
                <Tab.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{
                        tabBarIcon: ({ color, size }) => <User color={color} size={size} />
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
}
