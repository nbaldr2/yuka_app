import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Navigation } from './navigation/Navigation';
import { useAuthStore } from './stores/useAuthStore';
import { useThemeStore } from './stores/useThemeStore';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { authService } from './services/api';
import { theme } from './styles/theme';

const AuthScreen = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { setAuth } = useAuthStore();

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        try {
            const response = isLogin
                ? await authService.login({ email, password })
                : await authService.signup({ email, password });

            await setAuth(response.data.token, response.data.user);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    const handleGuestMode = () => {
        // Skip authentication for guest mode
        setAuth('guest-token', { id: 0, email: 'guest@example.com' });
    };

    return (
        <LinearGradient
            colors={['#5D3FD3', '#8A6FE8', '#B8A4F5']}
            style={styles.gradient}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.container}
            >
                <View style={styles.header}>
                    <Text style={styles.emoji}>🥗</Text>
                    <Text style={styles.title}>Yuka Scanner</Text>
                    <Text style={styles.subtitle}>Scan products, eat healthier</Text>
                </View>

                <View style={styles.form}>
                    <TextInput
                        style={styles.input}
                        placeholder="Email"
                        placeholderTextColor="#999"
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor="#999"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleSubmit}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={['#5D3FD3', '#7C60E8']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.buttonGradient}
                        >
                            {loading ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <Text style={styles.buttonText}>{isLogin ? 'Log In' : 'Sign Up'}</Text>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.switchButton}>
                        <Text style={styles.switchText}>
                            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
                        </Text>
                    </TouchableOpacity>

                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>OR</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    <TouchableOpacity
                        style={styles.guestButton}
                        onPress={handleGuestMode}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.guestButtonText}>Continue as Guest</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.footer}>
                    Your health companion for smarter food choices
                </Text>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    emoji: {
        fontSize: 64,
        marginBottom: 16,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        letterSpacing: 0.3,
    },
    form: {
        backgroundColor: 'white',
        padding: 24,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 8,
    },
    input: {
        height: 56,
        borderWidth: 1.5,
        borderColor: '#E5E5E5',
        borderRadius: 12,
        marginBottom: 16,
        paddingHorizontal: 16,
        fontSize: 16,
        backgroundColor: '#FAFAFA',
    },
    button: {
        height: 56,
        borderRadius: 12,
        overflow: 'hidden',
        marginTop: 8,
    },
    buttonGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 17,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    switchButton: {
        marginTop: 16,
        paddingVertical: 8,
    },
    switchText: {
        textAlign: 'center',
        color: '#5D3FD3',
        fontSize: 15,
        fontWeight: '600',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E5E5E5',
    },
    dividerText: {
        marginHorizontal: 16,
        color: '#999',
        fontSize: 13,
        fontWeight: '600',
    },
    guestButton: {
        height: 56,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#5D3FD3',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    guestButtonText: {
        color: '#5D3FD3',
        fontSize: 17,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    error: {
        color: '#EF4444',
        marginBottom: 12,
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '500',
    },
    footer: {
        textAlign: 'center',
        marginTop: 32,
        color: 'rgba(255,255,255,0.8)',
        fontSize: 13,
        letterSpacing: 0.3,
    },
});

export default function App() {
    const { isAuthenticated, loadAuth } = useAuthStore();
    const { loadTheme } = useThemeStore();
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const init = async () => {
            await Promise.all([loadAuth(), loadTheme()]);
            setReady(true);
        };
        init();
    }, []);

    if (!ready) return null;

    return (
        <SafeAreaProvider>
            <NavigationContainer>
                {isAuthenticated ? <Navigation /> : <AuthScreen />}
            </NavigationContainer>
        </SafeAreaProvider>
    );
}
