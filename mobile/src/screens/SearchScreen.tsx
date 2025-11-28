import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { productService } from '../services/api';
import { ModernCard } from '../components/ModernCard';
import { ScoreCard } from '../components/ScoreCard';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';
import type { SearchStackParamList } from '../types/navigation';

export const SearchScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<SearchStackParamList>>();
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!query) return;

        setLoading(true);
        try {
            // In a real app, we'd have a search endpoint. 
            // For now, we'll try to treat the query as a barcode
            const response = await productService.getByBarcode(query);
            if (response.data) {
                setResults([response.data] as any);
            }
        } catch (err) {
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={[styles.input, {
                        backgroundColor: currentTheme.surface,
                        color: currentTheme.text,
                        borderColor: currentTheme.border
                    }]}
                    placeholder="Enter barcode..."
                    placeholderTextColor={currentTheme.textSecondary}
                    value={query}
                    onChangeText={setQuery}
                    onSubmitEditing={handleSearch}
                    keyboardType="numeric"
                />
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: currentTheme.primary }]}
                    onPress={handleSearch}
                >
                    <Text style={styles.buttonText}>Search</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={results}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={({ item, index }) => (
                    <ModernCard
                        onPress={() => navigation.navigate('ProductResult', { product: item })}
                        delay={index * 50}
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
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={{ color: currentTheme.textSecondary }}>
                            {loading ? 'Searching...' : 'Enter a barcode to search'}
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
    searchContainer: {
        flexDirection: 'row',
        padding: 16,
    },
    input: {
        flex: 1,
        height: 50,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 16,
        marginRight: 10,
    },
    button: {
        justifyContent: 'center',
        paddingHorizontal: 20,
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
    list: {
        padding: 16,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    image: {
        width: 50,
        height: 50,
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
    },
    empty: {
        padding: 40,
        alignItems: 'center',
    },
});
