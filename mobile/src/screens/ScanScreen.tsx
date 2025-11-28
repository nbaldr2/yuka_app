import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
// import Animated, {
//     useSharedValue,
//     useAnimatedStyle,
//     withRepeat,
//     withTiming,
//     Easing,
//     FadeIn,
//     SlideInDown
// } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';
import type { ScanStackParamList, RootTabParamList } from '../types/navigation';

type ScanScreenNavigationProp = CompositeNavigationProp<
    NativeStackNavigationProp<ScanStackParamList, 'ScanCamera'>,
    BottomTabNavigationProp<RootTabParamList>
>;

export const ScanScreen = () => {
    const navigation = useNavigation<ScanScreenNavigationProp>();
    const { isDark } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    // // Animated scanning line
    // const scanLineY = useSharedValue(0);

    // Reset scanned state when screen comes into focus
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            setScanned(false);
        });
        return unsubscribe;
    }, [navigation]);

    // useEffect(() => {
    //     scanLineY.value = withRepeat(
    //         withTiming(300, { duration: 2000, easing: Easing.linear }),
    //         -1,
    //         false
    //     );
    // }, []);

    // const animatedLineStyle = useAnimatedStyle(() => ({
    //     transform: [{ translateY: scanLineY.value }],
    // }));

    if (!permission) {
        return <View style={styles.container}><Text>Requesting camera permission...</Text></View>;
    }

    if (!permission.granted) {
        return (
            <View style={[styles.container, styles.centered, { backgroundColor: currentTheme.background }]}>
                <View style={styles.permissionContainer}>
                    <Text style={[styles.permissionTitle, { color: currentTheme.text }]}>
                        📷 Camera Permission Required
                    </Text>
                    <Text style={[styles.permissionText, { color: currentTheme.textSecondary }]}>
                        We need access to your camera to scan product barcodes
                    </Text>
                    <TouchableOpacity
                        style={[styles.permissionButton, { backgroundColor: currentTheme.primary }]}
                        onPress={requestPermission}
                    >
                        <Text style={styles.permissionButtonText}>Grant Permission</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    const handleBarCodeScanned = ({ type, data }: { type: string, data: string }) => {
        setScanned(true);
        navigation.navigate('ProductResult', { barcode: data });
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={styles.camera}
                facing="back"
                barcodeScannerSettings={{
                    barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'],
                }}
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            >
                {/* Top gradient overlay */}
                <LinearGradient
                    colors={['rgba(0,0,0,0.7)', 'transparent']}
                    style={styles.topGradient}
                >
                    <View>
                        <Text style={styles.title}>Scan Barcode</Text>
                        <Text style={styles.subtitle}>Position the barcode within the frame</Text>
                    </View>
                </LinearGradient>

                {/* Scanning frame */}
                <View style={styles.scanFrame}>
                    {/* Corner brackets */}
                    <View style={[styles.corner, styles.topLeft]} />
                    <View style={[styles.corner, styles.topRight]} />
                    <View style={[styles.corner, styles.bottomLeft]} />
                    <View style={[styles.corner, styles.bottomRight]} />

                    {/* Animated scanning line - disabled for Expo Go compatibility */}
                    {/* <View style={styles.scanLine} /> */}
                </View>

                {/* Bottom controls */}
                <View style={styles.bottomContainer}>
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.bottomGradient}
                    >
                        <TouchableOpacity
                            style={styles.manualButton}
                            onPress={() => navigation.navigate('Search')}
                        >
                            <Text style={styles.manualButtonText}>Enter Manually</Text>
                        </TouchableOpacity>

                        {scanned && (
                            <TouchableOpacity
                                style={styles.scanAgainButton}
                                onPress={() => setScanned(false)}
                            >
                                <Text style={styles.scanAgainText}>Scan Again</Text>
                            </TouchableOpacity>
                        )}
                    </LinearGradient>
                </View>
            </CameraView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    camera: {
        flex: 1,
    },
    permissionContainer: {
        alignItems: 'center',
        padding: 32,
        maxWidth: 400,
    },
    permissionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
    },
    permissionText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
    },
    permissionButton: {
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    permissionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    topGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 40,
        zIndex: 1,
    },
    title: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 16,
        textAlign: 'center',
    },
    scanFrame: {
        position: 'absolute',
        top: '30%',
        left: '10%',
        right: '10%',
        height: 300,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.5)',
        borderRadius: 12,
    },
    corner: {
        position: 'absolute',
        width: 30,
        height: 30,
        borderColor: '#00FF00',
        borderWidth: 4,
    },
    topLeft: {
        top: -2,
        left: -2,
        borderBottomWidth: 0,
        borderRightWidth: 0,
        borderTopLeftRadius: 12,
    },
    topRight: {
        top: -2,
        right: -2,
        borderBottomWidth: 0,
        borderLeftWidth: 0,
        borderTopRightRadius: 12,
    },
    bottomLeft: {
        bottom: -2,
        left: -2,
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderBottomLeftRadius: 12,
    },
    bottomRight: {
        bottom: -2,
        right: -2,
        borderTopWidth: 0,
        borderLeftWidth: 0,
        borderBottomRightRadius: 12,
    },
    scanLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: '#00FF00',
        shadowColor: '#00FF00',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
    },
    bottomContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    bottomGradient: {
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    manualButton: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    manualButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    scanAgainButton: {
        marginTop: 12,
        paddingVertical: 12,
    },
    scanAgainText: {
        color: 'white',
        fontSize: 14,
        textAlign: 'center',
    },
});
