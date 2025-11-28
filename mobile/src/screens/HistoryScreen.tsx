import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, Image } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { userService } from '../services/api';
import { ScoreCard } from '../components/ScoreCard';
import { ModernCard } from '../components/ModernCard';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';
import type { HistoryStackParamList } from '../types/navigation';

export const HistoryScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<HistoryStackParamList>>();
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    const loadHistory = async () => {
        // Only show loading spinner on initial load, not pull-to-refresh
        if (!refreshing) setLoading(true);
        try {
            const response = await userService.getHistory();
            setHistory(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadHistory();
    };

    useFocusEffect(
        useCallback(() => {
            loadHistory();
        }, [])
    );

    return (
        <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
            <FlatList
                data={history}
                keyExtractor={(item) => `${item.id}-${item.scanned_at}`}
                renderItem={({ item, index }) => (
                    <ModernCard
                        onPress={() => navigation.navigate('ProductResult', { product: item })}
                        delay={index * 100} // Staggered animation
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
                                <Text style={[styles.date, { color: currentTheme.textSecondary }]}>
                                    {new Date(item.scanned_at).toLocaleDateString()}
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
                        <Text style={{ color: currentTheme.textSecondary }}>No scan history yet</Text>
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
    date: {
        fontSize: 12,
        fontStyle: 'italic',
    },
    empty: {
        padding: 40,
        alignItems: 'center',
    },
});
