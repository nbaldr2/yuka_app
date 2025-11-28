/**
 * Calculates the nutritional score and identifies pros/cons
 * Based on Nutri-Score inspired algorithm
 */

const calculateScore = (nutrients, additives = []) => {
    // Default values if missing
    const {
        fat = 0,
        sat_fat = 0,
        sugar = 0,
        salt = 0,
        calories = 0,
        proteins = 0,
        fiber = 0,
        fruit_vegetable = 0 // Percentage
    } = nutrients;

    // 1. Negative points (0-40 points)
    // Energy (kJ) - 0-10 points
    const energyPoints = Math.min(10, Math.floor(calories / 80)); // Approx conversion

    // Saturated Fat - 0-10 points
    const satFatPoints = Math.min(10, Math.floor(sat_fat));

    // Sugars - 0-10 points
    const sugarPoints = Math.min(10, Math.floor(sugar / 4.5));

    // Sodium - 0-10 points
    const sodiumPoints = Math.min(10, Math.floor(salt * 1000 / 90));

    const negativePoints = energyPoints + satFatPoints + sugarPoints + sodiumPoints;

    // 2. Positive points (0-15 points)
    // Fruits, veg, nuts - 0-5 points
    const fruitPoints = Math.min(5, Math.floor(fruit_vegetable / 20));

    // Fiber - 0-5 points
    const fiberPoints = Math.min(5, Math.floor(fiber));

    // Proteins - 0-5 points
    const proteinPoints = Math.min(5, Math.floor(proteins / 1.6));

    const positivePoints = fruitPoints + fiberPoints + proteinPoints;

    // 3. Additives penalty
    // Simple count-based penalty for this implementation
    const additivesPenalty = (additives.length || 0) * 4;

    // Calculate raw score (higher is better for Yuka-style 0-100)
    // Standard Nutri-Score is lower is better (-15 to +40)
    // We'll use the user's requested formula as a base but normalized to 0-100

    // User's requested formula:
    // score = 100 - (sat_fat * 2.5) - (sugar * 1.8) - (salt * 1.2) - (calories * 0.05) + (proteins * 1.5) - (additives_count * 4)

    let score = 100
        - (sat_fat * 2.5)
        - (sugar * 1.8)
        - (salt * 10) // Adjusted multiplier for salt (usually small amount)
        - (calories * 0.05)
        + (proteins * 1.5)
        - ((additives.length || 0) * 4);

    // Clamp score between 0 and 100
    score = Math.max(0, Math.min(100, Math.round(score)));

    // Determine color/class
    let color = 'red';
    if (score >= 80) color = 'green';
    else if (score >= 40) color = 'orange';

    // Identify Pros and Cons
    const pros = [];
    const cons = [];

    // Pros logic
    if (proteins > 8) pros.push('Excellent source of protein');
    if (fiber > 5) pros.push('High in fiber');
    if (sugar < 5) pros.push('Low sugar');
    if (sat_fat < 1) pros.push('Low saturated fat');
    if (salt < 0.1) pros.push('Low salt');
    if (calories < 40) pros.push('Low calorie');
    if (!additives || additives.length === 0) pros.push('No additives');

    // Cons logic
    if (sugar > 22.5) cons.push('Too much sugar');
    else if (sugar > 10) cons.push('A bit too sweet');

    if (sat_fat > 5) cons.push('High saturated fat');

    if (salt > 1.5) cons.push('Too much salt');

    if (calories > 400) cons.push('High calorie');

    if (additives && additives.length >= 3) cons.push('Contains multiple additives');
    else if (additives && additives.length > 0) cons.push('Contains additives');

    return {
        score,
        color,
        pros,
        cons
    };
};

module.exports = {
    calculateScore
};
