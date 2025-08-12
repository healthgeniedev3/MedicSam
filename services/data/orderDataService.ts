import * as FileSystem from "expo-file-system";
import { Address, Order, OrderItem } from "../../types/index";

interface OrdersData {
    orders: Order[];
}

const DATA_PATH = FileSystem.documentDirectory + "orders.json";

const initialize = async (): Promise<void> => {
    try {
        // Check if the file exists
        const fileInfo = await FileSystem.getInfoAsync(DATA_PATH);

        if (!fileInfo.exists) {
            // If file doesn't exist, create it with initial empty data
            await FileSystem.writeAsStringAsync(
                DATA_PATH,
                JSON.stringify({ orders: [] })
            );
        }
    } catch (error) {
        console.error("Error initializing order data service:", error);
        throw error;
    }
};

const readData = async (): Promise<OrdersData> => {
    await initialize();

    try {
        const content = await FileSystem.readAsStringAsync(DATA_PATH);
        return JSON.parse(content);
    } catch (error) {
        console.error("Error reading order data:", error);
        throw error;
    }
};

const writeData = async (data: OrdersData): Promise<void> => {
    await initialize();

    try {
        await FileSystem.writeAsStringAsync(
            DATA_PATH,
            JSON.stringify(data, null, 2)
        );
    } catch (error) {
        console.error("Error writing order data:", error);
        throw error;
    }
};

const getAllOrdersByUserId = async (userId: string): Promise<Order[]> => {
    try {
        const data = await readData();
        return data.orders.filter((order) => order.userId === userId);
    } catch (error) {
        console.error("Error getting orders by user ID:", error);
        throw error;
    }
};

const getOrderById = async (orderId: string): Promise<Order | null> => {
    try {
        const data = await readData();
        return data.orders.find((order) => order.id === orderId) || null;
    } catch (error) {
        console.error("Error getting order by ID:", error);
        throw error;
    }
};

const createOrder = async (
    userId: string,
    items: OrderItem[],
    shippingAddress: Address,
    paymentMethod: string,
    totalAmount: number,
    subtotal: number,
    discount: number,
    tax: number,
    shippingCharges: number,
    couponCode?: string,
    couponDiscount?: number
): Promise<Order> => {
    try {
        const data = await readData();

        // Generate order number
        const orderNumber = `ORD-${new Date().getFullYear()}-${String(data.orders.length + 1).padStart(6, "0")}`;

        // Create new order
        const newOrder: Order = {
            id: `order_${Date.now()}`,
            userId,
            orderNumber,
            items,
            totalItems: items.reduce((total, item) => total + item.quantity, 0),
            subtotal,
            discount,
            couponCode,
            couponDiscount,
            tax,
            shippingCharges,
            totalAmount,
            paymentMethod,
            paymentStatus: "pending",
            status: "pending",
            shippingAddress,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        data.orders.push(newOrder);
        await writeData(data);

        return newOrder;
    } catch (error) {
        console.error("Error creating order:", error);
        throw error;
    }
};

const updateOrderStatus = async (
    orderId: string,
    status: Order["status"]
): Promise<Order> => {
    try {
        const data = await readData();
        const orderIndex = data.orders.findIndex(
            (order) => order.id === orderId
        );

        if (orderIndex < 0) {
            throw new Error("Order not found");
        }

        // Update order status
        data.orders[orderIndex].status = status;
        data.orders[orderIndex].updatedAt = new Date().toISOString();

        // If status is delivered, set actual delivery date
        if (status === "delivered") {
            data.orders[orderIndex].actualDeliveryDate =
                new Date().toISOString();
        }

        await writeData(data);
        return data.orders[orderIndex];
    } catch (error) {
        console.error("Error updating order status:", error);
        throw error;
    }
};

const addOrderStatusTimeline = async (
    orderId: string,
    status: Order["status"],
    description: string
): Promise<void> => {
    try {
        // This would typically be implemented in a separate timeline service
        // For now, we'll just update the order's updatedAt field
        const data = await readData();
        const orderIndex = data.orders.findIndex(
            (order) => order.id === orderId
        );

        if (orderIndex >= 0) {
            data.orders[orderIndex].updatedAt = new Date().toISOString();
            await writeData(data);
        }
    } catch (error) {
        console.error("Error adding order status timeline:", error);
        throw error;
    }
};

export const orderDataService = {
    getAllOrdersByUserId,
    getOrderById,
    createOrder,
    updateOrderStatus,
    addOrderStatusTimeline,
};
