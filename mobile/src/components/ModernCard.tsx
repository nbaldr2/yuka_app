import React from 'react';
import { View, StyleSheet, Pressable, ViewStyle } from 'react-native';
// Temporarily disabled for Expo Go compatibility
// import Animated, { 
//     useAnimatedStyle, 
//     useSharedValue, 
//     withSpring, 
//     withTiming 
// } from 'react-native-reanimated';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';

interface ModernCardProps {
    children: React.ReactNode;
    onPress?: () => void;
    style?: ViewStyle;
    delay?: number;
}

export const ModernCard = ({ children, onPress, style, delay = 0 }: ModernCardProps) => {
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    // Animations disabled for Expo Go compatibility
    // const scale = useSharedValue(1);
    // const opacity = useSharedValue(0);
    // const translateY = useSharedValue(20);

    // React.useEffect(() => {
    //     opacity.value = withTiming(1, { duration: 500 });
    //     translateY.value = withSpring(0, { damping: 12 });
    // }, []);

    // const animatedStyle = useAnimatedStyle(() => ({
    //     transform: [
    //         { scale: scale.value }, 
    //         { translateY: translateY.value }
    //     ],
    //     opacity: opacity.value,
    // } as any));

    // const handlePressIn = () => {
    //     scale.value = withSpring(0.98);
    // };

    // const handlePressOut = () => {
    //     scale.value = withSpring(1);
    // };

    return (
        <View style={[style]}>
            <Pressable
                onPress={onPress}
                // onPressIn={onPress ? handlePressIn : undefined}
                // onPressOut={onPress ? handlePressOut : undefined}
                style={[
                    styles.card,
                    { backgroundColor: currentTheme.surface, shadowColor: isDark ? '#000' : '#888' }
                ]}
            >
                {children}
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
});
