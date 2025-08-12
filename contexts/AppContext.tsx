import React, { createContext, useContext, useEffect, useState } from "react";
import { cartDataService } from "../services/data/cartDataService";
import { userDataService } from "../services/data/userDataService";
import { Cart, User } from "../types/index";

interface AppContextType {
    user: User | null;
    cart: Cart | null;
    loading: boolean;
    setUser: (user: User | null) => void;
    setCart: (cart: Cart | null) => void;
    refreshCart: () => Promise<void>;
    logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = useState<User | null>(null);
    const [cart, setCart] = useState<Cart | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initialize app state
        initializeAppState();
    }, []);

    const initializeAppState = async () => {
        try {
            setLoading(true);

            // Check if user is logged in
            const userId = await userDataService.getCurrentUserId();
            if (userId) {
                // Get user data
                const userData = await userDataService.getUserById(userId);
                if (userData) {
                    setUser(userData);

                    // Get user's cart
                    const cartData =
                        await cartDataService.getCartByUserId(userId);
                    if (cartData) {
                        setCart(cartData);
                    } else {
                        // Create a new cart if none exists
                        const newCart =
                            await cartDataService.createCart(userId);
                        setCart(newCart);
                    }
                }
            }
        } catch (error) {
            console.error("Error initializing app state:", error);
        } finally {
            setLoading(false);
        }
    };

    const refreshCart = async () => {
        if (user) {
            try {
                const cartData = await cartDataService.getCartByUserId(user.id);
                if (cartData) {
                    setCart(cartData);
                }
            } catch (error) {
                console.error("Error refreshing cart:", error);
            }
        }
    };

    const logout = () => {
        setUser(null);
        setCart(null);
        userDataService.logout();
    };

    const contextValue: AppContextType = {
        user,
        cart,
        loading,
        setUser,
        setCart,
        refreshCart,
        logout,
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};
