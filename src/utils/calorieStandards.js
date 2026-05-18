/**
 * Calorie recommendation standards based on age and gender.
 * Sources: USDA Dietary Guidelines, WHO, ICMR (India).
 *
 * Daily totals are mid-range estimates for moderately active individuals.
 * Meal-level splits follow the widely-used 30/35/25/10 pattern.
 */

const STANDARDS = [
  { minAge: 2,  maxAge: 3,  male: 1200, female: 1100 },
  { minAge: 4,  maxAge: 8,  male: 1500, female: 1400 },
  { minAge: 9,  maxAge: 13, male: 1800, female: 1600 },
  { minAge: 14, maxAge: 18, male: 2600, female: 2000 },
  { minAge: 19, maxAge: 25, male: 2600, female: 2100 },
  { minAge: 26, maxAge: 30, male: 2400, female: 2000 },
  { minAge: 31, maxAge: 40, male: 2400, female: 2000 },
  { minAge: 41, maxAge: 50, male: 2200, female: 1800 },
  { minAge: 51, maxAge: 60, male: 2200, female: 1800 },
  { minAge: 61, maxAge: 70, male: 2000, female: 1600 },
  { minAge: 71, maxAge: 120, male: 1800, female: 1600 },
];

// Meal split percentages
const MEAL_SPLIT = {
  Breakfast: 0.25,
  Lunch: 0.35,
  Dinner: 0.30,
  Snack: 0.10,
};

/**
 * Get the recommended daily calorie intake for a given age and gender.
 * @param {number} age
 * @param {'male'|'female'} gender
 * @returns {number}
 */
export function getDailyRecommendation(age, gender = 'male') {
  const entry = STANDARDS.find(s => age >= s.minAge && age <= s.maxAge);
  if (!entry) return gender === 'male' ? 2000 : 1800; // fallback
  return entry[gender] || 2000;
}

/**
 * Get recommended calories per meal type for a given age and gender.
 * @param {number} age
 * @param {'male'|'female'} gender
 * @returns {{ Breakfast: number, Lunch: number, Dinner: number, Snack: number }}
 */
export function getMealRecommendations(age, gender = 'male') {
  const daily = getDailyRecommendation(age, gender);
  return {
    Breakfast: Math.round(daily * MEAL_SPLIT.Breakfast),
    Lunch: Math.round(daily * MEAL_SPLIT.Lunch),
    Dinner: Math.round(daily * MEAL_SPLIT.Dinner),
    Snack: Math.round(daily * MEAL_SPLIT.Snack),
  };
}

/**
 * Return the meal split percentages.
 */
export function getMealSplit() {
  return { ...MEAL_SPLIT };
}

export default STANDARDS;
