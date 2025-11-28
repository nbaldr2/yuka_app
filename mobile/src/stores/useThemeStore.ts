import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeState {
    isDark: boolean;
    toggleTheme: () => void;
    loadTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
    isDark: false,

    toggleTheme: () => {
        set((state) => {
            const newIsDark = !state.isDark;
            AsyncStorage.setItem('isDark', JSON.stringify(newIsDark));
            return { isDark: newIsDark };
        });
    },

    loadTheme: async () => {
        const isDarkStr = await AsyncStorage.getItem('isDark');
        if (isDarkStr) {
            set({ isDark: JSON.parse(isDarkStr) });
        }
    },
}));
