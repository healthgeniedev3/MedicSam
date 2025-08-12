import * as FileSystem from "expo-file-system";
import { Cart, CartItem } from "../../types/index";

interface CartsData {
    carts: Cart[];
}

const DATA_PATH = FileSystem.documentDirectory + "carts.json";

const initialize = async (): Promise<void> => {
    try {
        // Check if the file exists
        const fileInfo = await FileSystem.getInfoAsync(DATA_PATH);

        if (!fileInfo.exists) {
            // If file doesn't exist, create it with initial empty data
            await FileSystem.writeAsStringAsync(
                DATA_PATH,
                JSON.stringify({ carts: [] })
            );
        }
    } catch (error) {
        console.error("Error initializing cart data service:", error);
        throw error;
    }
};

const readData = async (): Promise<CartsData> => {
    await initialize();

    try {
        const content = await FileSystem.readAsStringAsync(DATA_PATH);
        return JSON.parse(content);
    } catch (error) {
        console.error("Error reading cart data:", error);
        throw error;
    }
};

const writeData = async (data: CartsData): Promise<void> => {
    await initialize();

    try {
        await FileSystem.writeAsStringAsync(
            DATA_PATH,
            JSON.stringify(data, null, 2)
        );
    } catch (error) {
        console.error("Error writing cart data:", error);
        throw error;
    }
};

const getCartByUserId = async (userId: string): Promise<Cart | null> => {
    try {
        const data = await readData();
        return data.carts.find((cart) => cart.userId === userId) || null;
    } catch (error) {
        console.error("Error getting cart by user ID:", error);
        throw error;
    }
};

const createCart = async (userId: string): Promise<Cart> => {
    try {
        const data = await readData();

        // Check if cart already exists for this user
        const existingCart = data.carts.find((cart) => cart.userId === userId);
        if (existingCart) {
            return existingCart;
        }

        // Create new cart
        const newCart: Cart = {
            id: `cart_${Date.now()}`,
            userId,
            items: [],
            totalItems: 0,
            subtotal: 0,
            discount: 0,
            couponCode: undefined,
            couponDiscount: undefined,
            tax: 0,
            shippingCharges: 0,
            totalAmount: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        data.carts.push(newCart);
        await writeData(data);

        return newCart;
    } catch (error) {
        console.error("Error creating cart:", error);
        throw error;
    }
};

const addItemToCart = async (
    userId: string,
    productId: string,
    quantity: number = 1
): Promise<Cart> => {
    try {
        const data = await readData();
        let userCart = data.carts.find((cart) => cart.userId === userId);

        // If no cart exists for user, create one
        if (!userCart) {
            userCart = await createCart(userId);
        }

        // Check if item already exists in cart
        const existingItemIndex = userCart.items.findIndex(
            (item) => item.productId === productId
        );

        if (existingItemIndex >= 0) {
            // Update quantity
            userCart.items[existingItemIndex].quantity += quantity;
        } else {
            // Add new item
            const newItem: CartItem = {
                id: `cart_item_${Date.now()}`,
                productId,
                quantity,
                addedAt: new Date().toISOString(),
            };
            userCart.items.push(newItem);
        }

        // Update cart totals
        userCart.totalItems = userCart.items.reduce(
            (total, item) => total + item.quantity,
            0
        );
        userCart.updatedAt = new Date().toISOString();

        // Save updated cart
        const cartIndex = data.carts.findIndex(
            (cart) => cart.userId === userId
        );
        if (cartIndex >= 0) {
            data.carts[cartIndex] = userCart;
        }

        await writeData(data);
        return userCart;
    } catch (error) {
        console.error("Error adding item to cart:", error);
        throw error;
    }
};

const removeItemFromCart = async (
    userId: string,
    productId: string
): Promise<Cart> => {
    try {
        const data = await readData();
        const userCart = data.carts.find((cart) => cart.userId === userId);

        if (!userCart) {
            throw new Error("Cart not found for user");
        }

        // Remove item from cart
        userCart.items = userCart.items.filter(
            (item) => item.productId !== productId
        );

        // Update cart totals
        userCart.totalItems = userCart.items.reduce(
            (total, item) => total + item.quantity,
            0
        );
        userCart.updatedAt = new Date().toISOString();

        // Save updated cart
        const cartIndex = data.carts.findIndex(
            (cart) => cart.userId === userId
        );
        if (cartIndex >= 0) {
            data.carts[cartIndex] = userCart;
        }

        await writeData(data);
        return userCart;
    } catch (error) {
        console.error("Error removing item from cart:", error);
        throw error;
    }
};

const updateItemQuantity = async (
    userId: string,
    productId: string,
    quantity: number
): Promise<Cart> => {
    try {
        const data = await readData();
        const userCart = data.carts.find((cart) => cart.userId === userId);

        if (!userCart) {
            throw new Error("Cart not found for user");
        }

        // Find item and update quantity
        const itemIndex = userCart.items.findIndex(
            (item) => item.productId === productId
        );
        if (itemIndex >= 0) {
            if (quantity <= 0) {
                // Remove item if quantity is 0 or less
                userCart.items.splice(itemIndex, 1);
            } else {
                // Update quantity
                userCart.items[itemIndex].quantity = quantity;
            }
        }

        // Update cart totals
        userCart.totalItems = userCart.items.reduce(
            (total, item) => total + item.quantity,
            0
        );
        userCart.updatedAt = new Date().toISOString();

        // Save updated cart
        const cartIndex = data.carts.findIndex(
            (cart) => cart.userId === userId
        );
        if (cartIndex >= 0) {
            data.carts[cartIndex] = userCart;
        }

        await writeData(data);
        return userCart;
    } catch (error) {
        console.error("Error updating item quantity:", error);
        throw error;
    }
};

const clearCart = async (userId: string): Promise<Cart> => {
    try {
        const data = await readData();
        const userCart = data.carts.find((cart) => cart.userId === userId);

        if (!userCart) {
            throw new Error("Cart not found for user");
        }

        // Clear all items
        userCart.items = [];
        userCart.totalItems = 0;
        userCart.subtotal = 0;
        userCart.discount = 0;
        userCart.couponCode = undefined;
        userCart.couponDiscount = undefined;
        userCart.tax = 0;
        userCart.shippingCharges = 0;
        userCart.totalAmount = 0;
        userCart.updatedAt = new Date().toISOString();

        // Save updated cart
        const cartIndex = data.carts.findIndex(
            (cart) => cart.userId === userId
        );
        if (cartIndex >= 0) {
            data.carts[cartIndex] = userCart;
        }

        await writeData(data);
        return userCart;
    } catch (error) {
        console.error("Error clearing cart:", error);
        throw error;
    }
};

export const cartDataService = {
    getCartByUserId,
    createCart,
    addItemToCart,
    removeItemFromCart,
    updateItemQuantity,
    clearCart,
};
