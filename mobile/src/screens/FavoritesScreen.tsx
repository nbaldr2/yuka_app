import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, Image } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { userService } from '../services/api';
import { ScoreCard } from '../components/ScoreCard';
import { ModernCard } from '../components/ModernCard';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';
import type { FavoritesStackParamList } from '../types/navigation';

export const FavoritesScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<FavoritesStackParamList>>();
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    const loadFavorites = async () => {
        if (!refreshing) setLoading(true);
        try {
            const response = await userService.getFavorites();
            setFavorites(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadFavorites();
    };

    useFocusEffect(
        useCallback(() => {
            loadFavorites();
        }, [])
    );

    return (
        <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
            <FlatList
                data={favorites}
                keyExtractor={(item: any) => `${item.id}`}
                renderItem={({ item, index }) => (
                    <ModernCard
                        onPress={() => navigation.navigate('ProductResult', { product: item })}
                        delay={index * 100}
                    >
                        <View style={styles.cardContent}>
                            <Image
                                source={{ uri: item.image_url }}
                                style={styles.image}
                                resizeMode="contain"
                            />
                            <View style={styles.info}>
                                <Text style={[styles.name, { color: currentTheme.text }]} numberOfLines={1}>
                                    {item.name}
                                </Text>
                                <Text style={[styles.brand, { color: currentTheme.textSecondary }]}>
                                    {item.brand}
                                </Text>
                            </View>
                            <ScoreCard score={item.score} color={item.color} size="small" />
                        </View>
                    </ModernCard>
                )}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={{ color: currentTheme.textSecondary }}>No favorites yet</Text>
                        <Text style={{ color: currentTheme.textSecondary, marginTop: 8 }}>
                            Tap the heart icon on a product to save it here
                        </Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    list: {
        padding: 16,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 8,
        marginRight: 12,
    },
    info: {
        flex: 1,
        marginRight: 12,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    brand: {
        fontSize: 14,
        marginBottom: 2,
    },
    empty: {
        padding: 40,
        alignItems: 'center',
    },
});
