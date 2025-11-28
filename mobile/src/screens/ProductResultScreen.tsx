import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
// import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';
import { productService, userService } from '../services/api';
import { ScoreCard } from '../components/ScoreCard';
import { ProductCard } from '../components/ProductCard';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';
import type { ScanStackParamList } from '../types/navigation';

type ProductResultRouteProp = RouteProp<ScanStackParamList, 'ProductResult'>;

export const ProductResultScreen = () => {
    const route = useRoute<ProductResultRouteProp>();
    const navigation = useNavigation<NativeStackNavigationProp<ScanStackParamList>>();
    const { barcode, product: initialProduct } = route.params || {};

    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    const [product, setProduct] = useState(initialProduct || null);
    const [alternatives, setAlternatives] = useState([]);
    const [loading, setLoading] = useState(!initialProduct);
    const [error, setError] = useState(null);

    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const loadProduct = async () => {
            try {
                if (!product && barcode) {
                    const response = await productService.getByBarcode(barcode);
                    setProduct(response.data);
                    // Try to add to history (will fail silently if not authenticated)
                    try {
                        await userService.addToHistory(response.data.id);
                    } catch (err) {
                        // Ignore - user not logged in
                    }
                }

                if (product?.id) {
                    const altResponse = await productService.getAlternatives(product.id);
                    setAlternatives(altResponse.data);

                    // Check if favorite
                    try {
                        const favResponse = await userService.getFavorites();
                        const isFav = favResponse.data.some((f: any) => f.id === product.id);
                        setIsFavorite(isFav);
                    } catch (err) {
                        // Ignore auth error
                    }
                }
            } catch (err) {
                setError('Could not load product details');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadProduct();
    }, [barcode, product?.id]);

    const toggleFavorite = async () => {
        if (!product) return;
        try {
            if (isFavorite) {
                await userService.removeFavorite(product.id);
                setIsFavorite(false);
            } else {
                await userService.addFavorite(product.id);
                setIsFavorite(true);
            }
        } catch (err) {
            // Show toast or alert that login is required
            alert('Please log in to save favorites');
        }
    };

    if (loading) {
        return (
            <View style={[styles.centered, { backgroundColor: currentTheme.background }]}>
                <ActivityIndicator size="large" color={currentTheme.primary} />
            </View>
        );
    }

    if (error || !product) {
        return (
            <View style={[styles.centered, { backgroundColor: currentTheme.background }]}>
                <Text style={{ color: currentTheme.error }}>{error || 'Product not found'}</Text>
            </View>
        );
    }

    const pros = JSON.parse(typeof product.pros === 'string' ? product.pros : JSON.stringify(product.pros || []));
    const cons = JSON.parse(typeof product.cons === 'string' ? product.cons : JSON.stringify(product.cons || []));

    return (
        <ScrollView style={[styles.container, { backgroundColor: currentTheme.background }]}>
            {/* Header Image */}
            <View style={styles.imageContainer}>
                {product.image_url ? (
                    <Image source={{ uri: product.image_url }} style={styles.image} resizeMode="contain" />
                ) : (
                    <View style={[styles.placeholder, { backgroundColor: currentTheme.surface }]} />
                )}
                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={toggleFavorite}
                >
                    <Text style={{ fontSize: 24 }}>
                        {isFavorite ? '❤️' : '🤍'}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Basic Info */}
            <View style={styles.header}>
                <View style={{ flex: 1 }}>
                    <Text style={[styles.name, { color: currentTheme.text }]}>{product.name}</Text>
                    <Text style={[styles.brand, { color: currentTheme.textSecondary }]}>{product.brand}</Text>
                </View>
                <ScoreCard score={product.score} color={product.color} size="large" />
            </View>

            {/* Pros & Cons */}
            <View style={[styles.section, { backgroundColor: currentTheme.surface }]}>
                <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>Analysis</Text>

                {pros.map((pro: string, index: number) => (
                    <View key={`pro-${index}`} style={styles.row}>
                        <Text style={{ color: theme.colors.score.green, marginRight: 8 }}>✓</Text>
                        <Text style={{ color: currentTheme.text }}>{pro}</Text>
                    </View>
                ))}

                {cons.map((con: string, index: number) => (
                    <View key={`con-${index}`} style={styles.row}>
                        <Text style={{ color: theme.colors.score.red, marginRight: 8 }}>✗</Text>
                        <Text style={{ color: currentTheme.text }}>{con}</Text>
                    </View>
                ))}
            </View>

            {/* Nutrition Table */}
            <View style={[styles.section, { backgroundColor: currentTheme.surface }]}>
                <Text style={[styles.sectionTitle, { color: currentTheme.text }]}>Nutrition (per 100g)</Text>
                <NutritionRow label="Calories" value={`${product.nutrients.calories} kcal`} theme={currentTheme} />
                <NutritionRow label="Fat" value={`${product.nutrients.fat} g`} theme={currentTheme} />
                <NutritionRow label="Saturated Fat" value={`${product.nutrients.sat_fat} g`} theme={currentTheme} />
                <NutritionRow label="Sugar" value={`${product.nutrients.sugar} g`} theme={currentTheme} />
                <NutritionRow label="Salt" value={`${product.nutrients.salt} g`} theme={currentTheme} />
                <NutritionRow label="Protein" value={`${product.nutrients.proteins} g`} theme={currentTheme} />
            </View>

            {/* Alternatives */}
            {alternatives.length > 0 && (
                <View style={styles.sectionTransparent}>
                    <Text style={[styles.sectionTitle, { color: currentTheme.text, marginLeft: 16 }]}>Healthier Alternatives</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
                        {alternatives.map((alt: any) => (
                            <View key={alt.id} style={{ width: 300, marginRight: 16 }}>
                                <ProductCard
                                    product={alt}
                                    onPress={() => navigation.push('ProductResult', { product: alt })}
                                />
                            </View>
                        ))}
                    </ScrollView>
                </View>
            )}

            <View style={{ height: 40 }} />
        </ScrollView>
    );
};

const NutritionRow = ({ label, value, theme }: any) => (
    <View style={[styles.nutritionRow, { borderBottomColor: theme.border }]}>
        <Text style={{ color: theme.textSecondary }}>{label}</Text>
        <Text style={{ color: theme.text, fontWeight: '600' }}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        height: 250,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        width: '100%',
        height: '100%',
    },
    header: {
        flexDirection: 'row',
        padding: 20,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    brand: {
        fontSize: 16,
    },
    section: {
        margin: 16,
        padding: 16,
        borderRadius: 12,
    },
    sectionTransparent: {
        marginTop: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 8,
        alignItems: 'center',
    },
    nutritionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
    },
    favoriteButton: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
});
