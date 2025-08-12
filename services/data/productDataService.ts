import { Product } from "../../types/index";

// The base URL for the DummyJSON API
const API_BASE_URL = "https://dummyjson.com";

/**
 * Maps a product object from the DummyJSON API to our internal Product type.
 * This acts as an anti-corruption layer, decoupling our app from the external API's data structure.
 * @param apiProduct - The raw product object from the API.
 * @returns A product object that conforms to our app's Product interface.
 */
const mapApiProductToProduct = (apiProduct: any): Product => {
    const discountedPrice = apiProduct.price * (1 - (apiProduct.discountPercentage || 0) / 100);

    return {
        id: `prod_${apiProduct.id}`,
        name: apiProduct.title,
        description: apiProduct.description,
        shortDescription: apiProduct.description.substring(0, 100) + "...",
        brand: apiProduct.brand || "Unknown Brand",
        category: apiProduct.category,
        price: apiProduct.price,
        discountedPrice: discountedPrice,
        discountPercentage: apiProduct.discountPercentage,
        images: apiProduct.images || [],
        thumbnail: apiProduct.thumbnail || "",
        inStock: apiProduct.stock > 0,
        stockQuantity: apiProduct.stock,
        rating: apiProduct.rating,
        reviewCount: apiProduct.reviews?.length || 0,
        specifications: {
            Weight: `${apiProduct.weight}g`,
            Dimensions: `${apiProduct.dimensions?.width}x${apiProduct.dimensions?.height}x${apiProduct.dimensions?.depth} cm`,
            Warranty: apiProduct.warrantyInformation,
            "Shipping Info": apiProduct.shippingInformation,
        },
        tags: apiProduct.tags || [],
        createdAt: apiProduct.meta?.createdAt,
        updatedAt: apiProduct.meta?.updatedAt,
    };
};

const getAllProducts = async (): Promise<Product[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/products?limit=100`);
        if (!response.ok) throw new Error("Failed to fetch products");
        const data = await response.json();
        return data.products.map(mapApiProductToProduct);
    } catch (error) {
        console.error("Error getting all products:", error);
        return []; // Return an empty array on error
    }
};

const getProductById = async (id: string): Promise<Product | null> => {
    // Extract the numeric part of the ID for the API call
    const numericId = id.replace("prod_", "");
    try {
        const response = await fetch(`${API_BASE_URL}/products/${numericId}`);
        if (!response.ok) throw new Error(`Failed to fetch product with id: ${id}`);
        const data = await response.json();
        return mapApiProductToProduct(data);
    } catch (error) {
        console.error(`Error getting product by ID (${id}):`, error);
        return null; // Return null on error
    }
};

const searchProducts = async (query: string): Promise<Product[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/search?q=${query}`);
        if (!response.ok) throw new Error(`Failed to search for: ${query}`);
        const data = await response.json();
        return data.products.map(mapApiProductToProduct);
    } catch (error) {
        console.error(`Error searching products with query "${query}":`, error);
        return [];
    }
};

const getFeaturedProducts = async (): Promise<Product[]> => {
    try {
        // For DummyJSON, we can fetch a small limit to act as featured products
        const response = await fetch(`${API_BASE_URL}/products?limit=8`);
        if (!response.ok) throw new Error("Failed to fetch featured products");
        const data = await response.json();
        return data.products.map(mapApiProductToProduct);
    } catch (error) {
        console.error("Error getting featured products:", error);
        return [];
    }
};

// DummyJSON does not have "Deals of the Day", so we'll fetch random products.
// We can simulate this by skipping some products and taking the next few.
const getDealsOfTheDay = async (): Promise<Product[]> => {
    try {
        // We'll simulate "Deals" by fetching products from a different category, "groceries".
        const response = await fetch(`${API_BASE_URL}/products/category/groceries?limit=8`);
        if (!response.ok) throw new Error("Failed to fetch deals of the day");
        const data = await response.json();
        return data.products.map(mapApiProductToProduct);
    } catch (error) {
        console.error("Error getting deals of the day:", error);
        return [];
    }
};

// This local filtering is not ideal with an API.
// In a real app, the API would handle filtering. For this simulation, we'll fetch all and filter.
const filterProducts = async (filters: {
    categories?: string[];
    minPrice?: number;
    maxPrice?: number;
    brands?: string[];
    minRating?: number;
}): Promise<Product[]> => {
    try {
        // Fetch all products to perform a local filter.
        const allProducts = await getAllProducts();
        let filteredProducts = [...allProducts];

        if (filters.categories && filters.categories.length > 0) {
            filteredProducts = filteredProducts.filter((p) =>
                filters.categories?.includes(p.category)
            );
        }
        if (filters.minPrice !== undefined) {
             filteredProducts = filteredProducts.filter(p => (p.discountedPrice ?? p.price) >= filters.minPrice!);
        }
        if (filters.maxPrice !== undefined) {
            filteredProducts = filteredProducts.filter(p => (p.discountedPrice ?? p.price) <= filters.maxPrice!);
        }
        if (filters.brands && filters.brands.length > 0) {
            filteredProducts = filteredProducts.filter((p) =>
                filters.brands?.includes(p.brand)
            );
        }
        if (filters.minRating !== undefined && filters.minRating > 0) {
             filteredProducts = filteredProducts.filter(p => p.rating >= filters.minRating!);
        }
        return filteredProducts;
    } catch(error) {
        console.error("Error filtering products:", error);
        return [];
    }
};

export const productDataService = {
    getAllProducts,
    getProductById,
    searchProducts,
    getFeaturedProducts,
    getDealsOfTheDay,
    filterProducts,
    // The following function is removed as the API provides categories, but not in a way that aligns with this filter anymore.
    // In a real-world scenario, you would fetch products by category via the API endpoint `/products/category/{categoryName}`
    // getProductsByCategory,
};
