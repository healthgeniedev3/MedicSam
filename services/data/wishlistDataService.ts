import * as FileSystem from "expo-file-system";
import { Wishlist, WishlistItem } from "../../types/index";

interface WishlistsData {
    wishlists: Wishlist[];
}

const DATA_PATH = FileSystem.documentDirectory + "wishlists.json";

const initialize = async (): Promise<void> => {
    try {
        // Check if the file exists
        const fileInfo = await FileSystem.getInfoAsync(DATA_PATH);

        if (!fileInfo.exists) {
            // If file doesn't exist, create it with initial empty data
            await FileSystem.writeAsStringAsync(
                DATA_PATH,
                JSON.stringify({ wishlists: [] })
            );
        }
    } catch (error) {
        console.error("Error initializing wishlist data service:", error);
        throw error;
    }
};

const readData = async (): Promise<WishlistsData> => {
    await initialize();

    try {
        const content = await FileSystem.readAsStringAsync(DATA_PATH);
        return JSON.parse(content);
    } catch (error) {
        console.error("Error reading wishlist data:", error);
        throw error;
    }
};

const writeData = async (data: WishlistsData): Promise<void> => {
    await initialize();

    try {
        await FileSystem.writeAsStringAsync(
            DATA_PATH,
            JSON.stringify(data, null, 2)
        );
    } catch (error) {
        console.error("Error writing wishlist data:", error);
        throw error;
    }
};

const getWishlistByUserId = async (
    userId: string
): Promise<Wishlist | null> => {
    try {
        const data = await readData();
        return (
            data.wishlists.find((wishlist) => wishlist.userId === userId) ||
            null
        );
    } catch (error) {
        console.error("Error getting wishlist by user ID:", error);
        throw error;
    }
};

const createWishlist = async (userId: string): Promise<Wishlist> => {
    try {
        const data = await readData();

        // Check if wishlist already exists for this user
        const existingWishlist = data.wishlists.find(
            (wishlist) => wishlist.userId === userId
        );
        if (existingWishlist) {
            return existingWishlist;
        }

        // Create new wishlist
        const newWishlist: Wishlist = {
            id: `wishlist_${Date.now()}`,
            userId,
            items: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        data.wishlists.push(newWishlist);
        await writeData(data);

        return newWishlist;
    } catch (error) {
        console.error("Error creating wishlist:", error);
        throw error;
    }
};

const addItemToWishlist = async (
    userId: string,
    productId: string
): Promise<Wishlist> => {
    try {
        const data = await readData();
        let userWishlist = data.wishlists.find(
            (wishlist) => wishlist.userId === userId
        );

        // If no wishlist exists for user, create one
        if (!userWishlist) {
            userWishlist = await createWishlist(userId);
        }

        // Check if item already exists in wishlist
        const existingItem = userWishlist.items.find(
            (item) => item.productId === productId
        );

        if (!existingItem) {
            // Add new item
            const newItem: WishlistItem = {
                id: `wishlist_item_${Date.now()}`,
                userId,
                productId,
                addedAt: new Date().toISOString(),
            };
            userWishlist.items.push(newItem);
        }

        userWishlist.updatedAt = new Date().toISOString();

        // Save updated wishlist
        const wishlistIndex = data.wishlists.findIndex(
            (wishlist) => wishlist.userId === userId
        );
        if (wishlistIndex >= 0) {
            data.wishlists[wishlistIndex] = userWishlist;
        }

        await writeData(data);
        return userWishlist;
    } catch (error) {
        console.error("Error adding item to wishlist:", error);
        throw error;
    }
};

const removeItemFromWishlist = async (
    userId: string,
    productId: string
): Promise<Wishlist> => {
    try {
        const data = await readData();
        const userWishlist = data.wishlists.find(
            (wishlist) => wishlist.userId === userId
        );

        if (!userWishlist) {
            throw new Error("Wishlist not found for user");
        }

        // Remove item from wishlist
        userWishlist.items = userWishlist.items.filter(
            (item) => item.productId !== productId
        );
        userWishlist.updatedAt = new Date().toISOString();

        // Save updated wishlist
        const wishlistIndex = data.wishlists.findIndex(
            (wishlist) => wishlist.userId === userId
        );
        if (wishlistIndex >= 0) {
            data.wishlists[wishlistIndex] = userWishlist;
        }

        await writeData(data);
        return userWishlist;
    } catch (error) {
        console.error("Error removing item from wishlist:", error);
        throw error;
    }
};

const isItemInWishlist = async (
    userId: string,
    productId: string
): Promise<boolean> => {
    try {
        const data = await readData();
        const userWishlist = data.wishlists.find(
            (wishlist) => wishlist.userId === userId
        );

        if (!userWishlist) {
            return false;
        }

        return userWishlist.items.some((item) => item.productId === productId);
    } catch (error) {
        console.error("Error checking if item is in wishlist:", error);
        throw error;
    }
};

export const wishlistDataService = {
    getWishlistByUserId,
    createWishlist,
    addItemToWishlist,
    removeItemFromWishlist,
    isItemInWishlist,
};
