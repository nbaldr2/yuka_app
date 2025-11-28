import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { ScoreCard } from './ScoreCard';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';

interface ProductCardProps {
    product: any;
    onPress: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    return (
        <TouchableOpacity
            style={[styles.container, { backgroundColor: currentTheme.surface, borderColor: currentTheme.border }]}
            onPress={onPress}
        >
            <View style={styles.imageContainer}>
                {product.image_url ? (
                    <Image source={{ uri: product.image_url }} style={styles.image} resizeMode="contain" />
                ) : (
                    <View style={[styles.placeholder, { backgroundColor: currentTheme.border }]} />
                )}
            </View>

            <View style={styles.infoContainer}>
                <Text style={[styles.name, { color: currentTheme.text }]} numberOfLines={1}>
                    {product.name}
                </Text>
                <Text style={[styles.brand, { color: currentTheme.textSecondary }]} numberOfLines={1}>
                    {product.brand}
                </Text>
            </View>

            <View style={styles.scoreContainer}>
                <ScoreCard score={product.score} color={product.color} size="small" />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
        borderWidth: 1,
        alignItems: 'center',
    },
    imageContainer: {
        width: 50,
        height: 50,
        marginRight: 12,
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 4,
    },
    placeholder: {
        width: '100%',
        height: '100%',
        borderRadius: 4,
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    brand: {
        fontSize: 14,
    },
    scoreContainer: {
        marginLeft: 8,
    },
});
