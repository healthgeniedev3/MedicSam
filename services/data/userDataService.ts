import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system";
import { User } from "../../types/index";

interface UsersData {
    users: User[];
}

const DATA_PATH = FileSystem.documentDirectory + "users.json";
const CURRENT_USER_KEY = "@current_user_id";

const initialize = async (): Promise<void> => {
    try {
        // Check if the file exists
        const fileInfo = await FileSystem.getInfoAsync(DATA_PATH);

        if (!fileInfo.exists) {
            // If file doesn't exist, create it with initial empty data
            await FileSystem.writeAsStringAsync(
                DATA_PATH,
                JSON.stringify({ users: [] })
            );
        }
    } catch (error) {
        console.error("Error initializing user data service:", error);
        throw error;
    }
};

const readData = async (): Promise<UsersData> => {
    await initialize();

    try {
        const content = await FileSystem.readAsStringAsync(DATA_PATH);
        return JSON.parse(content);
    } catch (error) {
        console.error("Error reading user data:", error);
        throw error;
    }
};

const writeData = async (data: UsersData): Promise<void> => {
    await initialize();

    try {
        await FileSystem.writeAsStringAsync(
            DATA_PATH,
            JSON.stringify(data, null, 2)
        );
    } catch (error) {
        console.error("Error writing user data:", error);
        throw error;
    }
};

const getCurrentUserId = async (): Promise<string | null> => {
    try {
        return await AsyncStorage.getItem(CURRENT_USER_KEY);
    } catch (error) {
        console.error("Error getting current user ID:", error);
        return null;
    }
};

const setCurrentUserId = async (userId: string): Promise<void> => {
    try {
        await AsyncStorage.setItem(CURRENT_USER_KEY, userId);
    } catch (error) {
        console.error("Error setting current user ID:", error);
        throw error;
    }
};

const clearCurrentUserId = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(CURRENT_USER_KEY);
    } catch (error) {
        console.error("Error clearing current user ID:", error);
        throw error;
    }
};

const getUserById = async (id: string): Promise<User | null> => {
    try {
        const data = await readData();
        return data.users.find((user) => user.id === id) || null;
    } catch (error) {
        console.error("Error getting user by ID:", error);
        throw error;
    }
};

const getUserByPhone = async (phoneNumber: string): Promise<User | null> => {
    try {
        const data = await readData();
        return (
            data.users.find((user) => user.phoneNumber === phoneNumber) || null
        );
    } catch (error) {
        console.error("Error getting user by phone:", error);
        throw error;
    }
};

const createUser = async (
    userData: Omit<User, "id" | "createdAt" | "updatedAt">
): Promise<User> => {
    try {
        const data = await readData();

        // Check if user already exists
        const existingUser = data.users.find(
            (user) => user.phoneNumber === userData.phoneNumber
        );
        if (existingUser) {
            throw new Error("User with this phone number already exists");
        }

        // Create new user with generated ID
        const newUser: User = {
            ...userData,
            id: `user_${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        // Add to users array
        data.users.push(newUser);

        // Save updated data
        await writeData(data);

        return newUser;
    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
};

const updateUser = async (
    id: string,
    updates: Partial<Omit<User, "id" | "createdAt">>
): Promise<User | null> => {
    try {
        const data = await readData();

        const userIndex = data.users.findIndex((user) => user.id === id);
        if (userIndex === -1) return null;

        // Update user data
        data.users[userIndex] = {
            ...data.users[userIndex],
            ...updates,
            updatedAt: new Date().toISOString(),
        };

        // Save updated data
        await writeData(data);

        return data.users[userIndex];
    } catch (error) {
        console.error("Error updating user:", error);
        throw error;
    }
};

const logout = async (): Promise<void> => {
    try {
        await clearCurrentUserId();
    } catch (error) {
        console.error("Error during logout:", error);
        throw error;
    }
};

export const userDataService = {
    getCurrentUserId,
    setCurrentUserId,
    clearCurrentUserId,
    getUserById,
    getUserByPhone,
    createUser,
    updateUser,
    logout,
};
