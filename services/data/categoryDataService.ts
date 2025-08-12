import { Category } from "../../types/index";

const API_BASE_URL = "https://dummyjson.com";

/**
 * Maps a category object from the DummyJSON API to our internal Category type.
 * @param apiCategory - The raw category object from the API, e.g., { slug: "smartphones", name: "Smartphones" }
 * @returns A category object that conforms to our app's Category interface.
 */
const mapApiCategoryToCategory = (apiCategory: { slug: string; name: string }, index: number): Category => {
    return {
        id: `cat_${index + 1}`,
        name: apiCategory.name,
        slug: apiCategory.slug,
        isActive: true, // Assume all categories from the API are active
        sortOrder: index + 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
};

const getAllCategories = async (): Promise<Category[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/categories`);
        if (!response.ok) throw new Error("Failed to fetch categories");
        const data = await response.json();
        // The API returns an array of objects: { slug: string, name: string }[]
        return data.map(mapApiCategoryToCategory);
    } catch (error) {
        console.error("Error getting all categories:", error);
        return [];
    }
};

const getCategoryById = async (id: string): Promise<Category | null> => {
    try {
        const allCategories = await getAllCategories();
        return allCategories.find((category) => category.id === id) || null;
    } catch (error) {
        console.error(`Error getting category by ID (${id}):`, error);
        return null;
    }
};

const getCategoryBySlug = async (slug: string): Promise<Category | null> => {
    try {
        const allCategories = await getAllCategories();
        return allCategories.find((category) => category.slug === slug) || null;
    } catch (error) {
        console.error(`Error getting category by slug (${slug}):`, error);
        return null;
    }
};


const getActiveCategories = async (): Promise<Category[]> => {
    return await getAllCategories();
};

export const categoryDataService = {
    getAllCategories,
    getCategoryById,
    getCategoryBySlug,
    getActiveCategories,
};
