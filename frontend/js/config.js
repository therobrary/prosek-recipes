/**
 * Application configuration
 */
export const API_URL = 'https://family-recipes-backend.robrary.workers.dev/api/recipes';

export const SORT_OPTIONS = [
    { value: 'title', label: 'A-Z' },
    { value: 'title-desc', label: 'Z-A' },
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'favorites', label: 'Favorites First' }
];

export const CATEGORY_COLORS = {
    'Dessert': 'bg-[#F3E4D3] text-[#8A4B2A]',
    'Main Dish': 'bg-[#E4E8D9] text-[#44552F]',
    'Soup & Stew': 'bg-[#E9E6D8] text-[#6B5E3A]',
    'Salad': 'bg-[#E4E8D9] text-[#44552F]',
    'Breakfast': 'bg-[#EFE9DC] text-[#6E5A33]',
    'Beverage': 'bg-[#E9E6D8] text-[#6B5E3A]',
    'Mexican': 'bg-[#F3E4D3] text-[#8A4B2A]',
    'Pasta & Italian': 'bg-[#E4E8D9] text-[#44552F]'
};

export const VALIDATION_LIMITS = {
    title: 200,
    serves: 100,
    cookTime: 100,
    ingredient: 500,
    direction: 2000,
    tag: 50
};
