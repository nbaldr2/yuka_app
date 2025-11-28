import type { NavigatorScreenParams } from '@react-navigation/native';

// Define Product type
export type Product = {
    id: number;
    barcode: string;
    name: string;
    brand?: string;
    score?: number | string;
    color?: string;
    nutriscore?: string;
    nova_score?: number;
    ecoscore?: string;
    image_url?: string;
    pros?: string | string[];
    cons?: string | string[];
    nutrients?: {
        calories: number;
        fat: number;
        sat_fat: number;
        sugar: number;
        salt: number;
        proteins: number;
    };
};

// Stack navigators parameter lists
export type ScanStackParamList = {
    ScanCamera: undefined;
    ProductResult: { barcode?: string; product?: Product };
};

export type SearchStackParamList = {
    SearchMain: undefined;
    ProductResult: { barcode?: string; product?: Product };
};

export type HistoryStackParamList = {
    HistoryMain: undefined;
    ProductResult: { barcode?: string; product?: Product };
};

export type FavoritesStackParamList = {
    FavoritesMain: undefined;
    ProductResult: { barcode?: string; product?: Product };
};

// Root tab navigator parameter list
export type RootTabParamList = {
    Scan: NavigatorScreenParams<ScanStackParamList>;
    Search: NavigatorScreenParams<SearchStackParamList>;
    History: NavigatorScreenParams<HistoryStackParamList>;
    Favorites: NavigatorScreenParams<FavoritesStackParamList>;
    Profile: undefined;
};

// Extend the global namespace for type safety
declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootTabParamList { }
    }
}
