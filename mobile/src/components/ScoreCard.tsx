import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';

interface ScoreCardProps {
    score: number | string;
    color: string;
    size?: 'small' | 'medium' | 'large';
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ score, color, size = 'medium' }) => {
    const getDimensions = () => {
        switch (size) {
            case 'small': return { width: 30, height: 30, fontSize: 12 };
            case 'large': return { width: 80, height: 80, fontSize: 32 };
            default: return { width: 50, height: 50, fontSize: 18 };
        }
    };

    const dims = getDimensions();

    // Map backend color string to theme color
    const getColor = (c: string) => {
        if (c === 'green') return theme.colors.score.green;
        if (c === 'orange') return theme.colors.score.orange;
        if (c === 'red') return theme.colors.score.red;
        return theme.colors.score.red; // Default
    };

    return (
        <View style={[
            styles.container,
            {
                width: dims.width,
                height: dims.height,
                borderRadius: dims.width / 2,
                backgroundColor: getColor(color)
            }
        ]}>
            <Text style={[styles.text, { fontSize: dims.fontSize }]}>{score}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
});
