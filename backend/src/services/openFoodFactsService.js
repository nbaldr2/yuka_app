const axios = require('axios');

const BASE_URL = 'https://world.openfoodfacts.org/api/v0/product';

const getProductFromOFF = async (barcode) => {
    try {
        const response = await axios.get(`${BASE_URL}/${barcode}.json`);

        if (response.data.status === 0) {
            return null; // Product not found
        }

        const product = response.data.product;

        // Extract relevant data
        const nutrients = {
            fat: product.nutriments?.fat_100g || 0,
            sat_fat: product.nutriments?.['saturated-fat_100g'] || 0,
            sugar: product.nutriments?.sugars_100g || 0,
            salt: product.nutriments?.salt_100g || 0,
            calories: product.nutriments?.['energy-kcal_100g'] || 0,
            proteins: product.nutriments?.proteins_100g || 0,
            fiber: product.nutriments?.fiber_100g || 0,
            fruit_vegetable: product.nutriments?.['fruits-vegetables-nuts_100g-estimate'] || 0
        };

        // Extract additives (tags)
        const additives = product.additives_tags || [];

        // Map to our structure
        return {
            barcode: product.code,
            name: product.product_name || 'Unknown Product',
            brand: product.brands || 'Unknown Brand',
            image_url: product.image_front_url || product.image_url || '',
            nutrients,
            additives,
            // We don't have category ID mapping here, so we'll need to handle that in controller
            // or use a default/generic category
            category_name: product.categories_tags?.[0] || 'Unknown'
        };
    } catch (error) {
        console.error('Error fetching from OpenFoodFacts:', error.message);
        return null;
    }
};

module.exports = {
    getProductFromOFF
};
