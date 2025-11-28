import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScanScreen } from '../screens/ScanScreen';
import { ProductResultScreen } from '../screens/ProductResultScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';
import type { ScanStackParamList, SearchStackParamList, HistoryStackParamList, FavoritesStackParamList, RootTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<RootTabParamList>();
const ScanStack = createNativeStackNavigator<ScanStackParamList>();
const SearchStack = createNativeStackNavigator<SearchStackParamList>();
const HistoryStack = createNativeStackNavigator<HistoryStackParamList>();
const FavoritesStack = createNativeStackNavigator<FavoritesStackParamList>();

const ScanStackNavigator = () => {
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    return (
        <ScanStack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: currentTheme.surface },
                headerTintColor: currentTheme.text,
            }}
        >
            <ScanStack.Screen name="ScanCamera" component={ScanScreen} options={{ headerShown: false }} />
            <ScanStack.Screen name="ProductResult" component={ProductResultScreen} options={{ title: 'Product Details' }} />
        </ScanStack.Navigator>
    );
};

const SearchStackNavigator = () => {
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    return (
        <SearchStack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: currentTheme.surface },
                headerTintColor: currentTheme.text,
            }}
        >
            <SearchStack.Screen name="SearchMain" component={SearchScreen} options={{ title: 'Search' }} />
            <SearchStack.Screen name="ProductResult" component={ProductResultScreen} options={{ title: 'Product Details' }} />
        </SearchStack.Navigator>
    );
};

const HistoryStackNavigator = () => {
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    return (
        <HistoryStack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: currentTheme.surface },
                headerTintColor: currentTheme.text,
            }}
        >
            <HistoryStack.Screen name="HistoryMain" component={HistoryScreen} options={{ title: 'History' }} />
            <HistoryStack.Screen name="ProductResult" component={ProductResultScreen} options={{ title: 'Product Details' }} />
        </HistoryStack.Navigator>
    );
};

const FavoritesStackNavigator = () => {
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    return (
        <FavoritesStack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: currentTheme.surface },
                headerTintColor: currentTheme.text,
            }}
        >
            <FavoritesStack.Screen name="FavoritesMain" component={FavoritesScreen} options={{ title: 'Favorites' }} />
            <FavoritesStack.Screen name="ProductResult" component={ProductResultScreen} options={{ title: 'Product Details' }} />
        </FavoritesStack.Navigator>
    );
};

export const Navigation = () => {
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: currentTheme.surface,
                    borderTopColor: currentTheme.border,
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: currentTheme.primary,
                tabBarInactiveTintColor: currentTheme.textSecondary,
                tabBarShowLabel: false, // Minimal look: hide labels
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap;

                    if (route.name === 'Scan') {
                        iconName = focused ? 'barcode' : 'barcode-outline';
                    } else if (route.name === 'Search') {
                        iconName = focused ? 'search' : 'search-outline';
                    } else if (route.name === 'History') {
                        iconName = focused ? 'time' : 'time-outline';
                    } else if (route.name === 'Favorites') {
                        iconName = focused ? 'heart' : 'heart-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    } else {
                        iconName = 'help-circle-outline';
                    }

                    return <Ionicons name={iconName} size={24} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Scan" component={ScanStackNavigator} />
            <Tab.Screen name="Search" component={SearchStackNavigator} />
            <Tab.Screen name="History" component={HistoryStackNavigator} />
            <Tab.Screen name="Favorites" component={FavoritesStackNavigator} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};
