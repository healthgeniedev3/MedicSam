import * as FileSystem from "expo-file-system";
import { Address } from "../../types/index";

interface AddressesData {
    addresses: Address[];
}

const DATA_PATH = FileSystem.documentDirectory + "addresses.json";

const initialize = async (): Promise<void> => {
    try {
        // Check if the file exists
        const fileInfo = await FileSystem.getInfoAsync(DATA_PATH);

        if (!fileInfo.exists) {
            // If file doesn't exist, create it with initial empty data
            await FileSystem.writeAsStringAsync(
                DATA_PATH,
                JSON.stringify({ addresses: [] })
            );
        }
    } catch (error) {
        console.error("Error initializing address data service:", error);
        throw error;
    }
};

const readData = async (): Promise<AddressesData> => {
    await initialize();

    try {
        const content = await FileSystem.readAsStringAsync(DATA_PATH);
        return JSON.parse(content);
    } catch (error) {
        console.error("Error reading address data:", error);
        throw error;
    }
};

const writeData = async (data: AddressesData): Promise<void> => {
    await initialize();

    try {
        await FileSystem.writeAsStringAsync(
            DATA_PATH,
            JSON.stringify(data, null, 2)
        );
    } catch (error) {
        console.error("Error writing address data:", error);
        throw error;
    }
};

const getAllAddressesByUserId = async (userId: string): Promise<Address[]> => {
    try {
        const data = await readData();
        return data.addresses.filter((address) => address.userId === userId);
    } catch (error) {
        console.error("Error getting addresses by user ID:", error);
        throw error;
    }
};

const getAddressById = async (addressId: string): Promise<Address | null> => {
    try {
        const data = await readData();
        return (
            data.addresses.find((address) => address.id === addressId) || null
        );
    } catch (error) {
        console.error("Error getting address by ID:", error);
        throw error;
    }
};

const createAddress = async (
    userId: string,
    name: string,
    phone: string,
    addressLine1: string,
    addressLine2: string,
    city: string,
    state: string,
    zipCode: string
): Promise<Address> => {
    try {
        const data = await readData();

        // Create new address
        const newAddress: Address = {
            id: `addr_${Date.now()}`,
            userId,
            name,
            phone,
            addressLine1,
            addressLine2,
            city,
            state,
            zipCode,
            isDefault:
                data.addresses.filter((addr) => addr.userId === userId)
                    .length === 0, // First address is default
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        data.addresses.push(newAddress);
        await writeData(data);

        return newAddress;
    } catch (error) {
        console.error("Error creating address:", error);
        throw error;
    }
};

const updateAddress = async (
    addressId: string,
    updates: Partial<Omit<Address, "id" | "userId" | "createdAt">>
): Promise<Address> => {
    try {
        const data = await readData();
        const addressIndex = data.addresses.findIndex(
            (address) => address.id === addressId
        );

        if (addressIndex < 0) {
            throw new Error("Address not found");
        }

        // Update address
        data.addresses[addressIndex] = {
            ...data.addresses[addressIndex],
            ...updates,
            updatedAt: new Date().toISOString(),
        };

        await writeData(data);
        return data.addresses[addressIndex];
    } catch (error) {
        console.error("Error updating address:", error);
        throw error;
    }
};

const deleteAddress = async (addressId: string): Promise<void> => {
    try {
        const data = await readData();
        const addressIndex = data.addresses.findIndex(
            (address) => address.id === addressId
        );

        if (addressIndex < 0) {
            throw new Error("Address not found");
        }

        // Remove address
        data.addresses.splice(addressIndex, 1);
        await writeData(data);
    } catch (error) {
        console.error("Error deleting address:", error);
        throw error;
    }
};

const setDefaultAddress = async (
    userId: string,
    addressId: string
): Promise<void> => {
    try {
        const data = await readData();

        // Set all addresses for this user to non-default
        data.addresses.forEach((address) => {
            if (address.userId === userId) {
                address.isDefault = false;
            }
        });

        // Set specified address as default
        const addressIndex = data.addresses.findIndex(
            (address) => address.id === addressId && address.userId === userId
        );
        if (addressIndex >= 0) {
            data.addresses[addressIndex].isDefault = true;
            data.addresses[addressIndex].updatedAt = new Date().toISOString();
        }

        await writeData(data);
    } catch (error) {
        console.error("Error setting default address:", error);
        throw error;
    }
};

export const addressDataService = {
    getAllAddressesByUserId,
    getAddressById,
    createAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
};
