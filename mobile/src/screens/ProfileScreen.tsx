import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useAuthStore } from '../stores/useAuthStore';
import { useThemeStore } from '../stores/useThemeStore';
import { theme } from '../styles/theme';

export const ProfileScreen = () => {
    const { user, logout } = useAuthStore();
    const { isDark, toggleTheme } = useThemeStore();
    const currentTheme = isDark ? theme.dark : theme.light;

    return (
        <View style={[styles.container, { backgroundColor: currentTheme.background }]}>
            <View style={[styles.header, { borderBottomColor: currentTheme.border }]}>
                <View style={[styles.avatar, { backgroundColor: currentTheme.primary }]}>
                    <Text style={styles.avatarText}>{user?.email?.charAt(0).toUpperCase()}</Text>
                </View>
                <Text style={[styles.email, { color: currentTheme.text }]}>{user?.email}</Text>
            </View>

            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: currentTheme.textSecondary }]}>Preferences</Text>

                <View style={[styles.row, { borderBottomColor: currentTheme.border }]}>
                    <Text style={{ color: currentTheme.text, fontSize: 16 }}>Dark Mode</Text>
                    <Switch value={isDark} onValueChange={toggleTheme} />
                </View>
            </View>

            <TouchableOpacity
                style={[styles.logoutButton, { borderColor: currentTheme.error }]}
                onPress={logout}
            >
                <Text style={{ color: currentTheme.error, fontSize: 16, fontWeight: '600' }}>Log Out</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 30,
        alignItems: 'center',
        borderBottomWidth: 1,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
    },
    email: {
        fontSize: 18,
        fontWeight: '600',
    },
    section: {
        marginTop: 30,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 14,
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
    },
    logoutButton: {
        margin: 30,
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        alignItems: 'center',
    },
});
