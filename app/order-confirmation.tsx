import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Header from "../components/Header";
import { orderDataService } from "../services/data/orderDataService";
import { Order } from "../types/index";

export default function OrderConfirmationPage() {
    const router = useRouter();
    const { orderId } = useLocalSearchParams();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (orderId) {
            fetchOrder();
        }
    }, [orderId]);

    const fetchOrder = async () => {
        try {
            setLoading(true);
            const orderData = await orderDataService.getOrderById(
                orderId as string
            );
            if (orderData) {
                setOrder(orderData);
            }
        } catch (error) {
            console.error("Error fetching order:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleContinueShopping = () => {
        router.push("/shop" as any);
    };

    const handleViewOrderDetails = () => {
        router.push({
            pathname: "/order-details",
            params: { orderId: order?.id },
        } as any);
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <Text style={styles.loadingText}>Loading order details...</Text>
            </View>
        );
    }

    if (!order) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Order not found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Header
                userId="user_001"
                onSidebarToggle={() => console.log("Sidebar toggle")}
                showCartIcon={false}
            />

            <ScrollView style={styles.content}>
                <View style={styles.confirmationContainer}>
                    <Text style={styles.checkmark}>✓</Text>
                    <Text style={styles.confirmationTitle}>
                        Order Placed Successfully!
                    </Text>

                    <View style={styles.orderInfo}>
                        <Text style={styles.orderInfoLabel}>Order ID:</Text>
                        <Text style={styles.orderInfoValue}>
                            {order.orderNumber}
                        </Text>
                    </View>

                    <View style={styles.orderInfo}>
                        <Text style={styles.orderInfoLabel}>Order Date:</Text>
                        <Text style={styles.orderInfoValue}>
                            {new Date(order.createdAt).toLocaleDateString()}
                        </Text>
                    </View>

                    <View style={styles.orderInfo}>
                        <Text style={styles.orderInfoLabel}>Total Amount:</Text>
                        <Text style={styles.orderInfoValue}>
                            ₹{order.totalAmount.toFixed(2)}
                        </Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📦 Order Summary</Text>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Items:</Text>
                        <Text style={styles.summaryValue}>
                            {order.totalItems}
                        </Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Payment Method:</Text>
                        <Text style={styles.summaryValue}>
                            {order.paymentMethod}
                        </Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>
                            Delivery Address:
                        </Text>
                        <Text style={styles.summaryValue}>
                            {order.shippingAddress.addressLine1}
                            {order.shippingAddress.addressLine2
                                ? `, ${order.shippingAddress.addressLine2}`
                                : ""}
                            {`, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}`}
                        </Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🚚 Track Order</Text>
                    <View style={styles.trackOrderContainer}>
                        <View style={styles.statusContainer}>
                            <View
                                style={[styles.statusDot, styles.activeDot]}
                            />
                            <Text style={styles.statusText}>Confirmed</Text>
                        </View>

                        <View style={styles.statusLine} />

                        <View style={styles.statusContainer}>
                            <View
                                style={[styles.statusDot, styles.activeDot]}
                            />
                            <Text style={styles.statusText}>Shipped</Text>
                        </View>

                        <View style={styles.statusLine} />

                        <View style={styles.statusContainer}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>
                                Out for Delivery
                            </Text>
                        </View>

                        <View style={styles.statusLine} />

                        <View style={styles.statusContainer}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>Delivered</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.button, styles.continueButton]}
                    onPress={handleContinueShopping}
                >
                    <Text style={styles.buttonText}>Continue Shopping</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.detailsButton]}
                    onPress={handleViewOrderDetails}
                >
                    <Text style={styles.buttonText}>View Order Details</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    content: {
        flex: 1,
    },
    loadingText: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        padding: 20,
    },
    errorText: {
        fontSize: 16,
        color: "#FF5722",
        textAlign: "center",
        padding: 20,
    },
    confirmationContainer: {
        backgroundColor: "#fff",
        margin: 16,
        borderRadius: 8,
        padding: 32,
        alignItems: "center",
    },
    checkmark: {
        fontSize: 48,
        color: "#4CAF50",
        marginBottom: 16,
    },
    confirmationTitle: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#333",
        textAlign: "center",
        marginBottom: 24,
    },
    orderInfo: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginBottom: 12,
    },
    orderInfoLabel: {
        fontSize: 16,
        color: "#666",
    },
    orderInfoValue: {
        fontSize: 16,
        color: "#333",
        fontWeight: "bold",
    },
    section: {
        backgroundColor: "#fff",
        margin: 16,
        borderRadius: 8,
        padding: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 16,
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    summaryLabel: {
        fontSize: 16,
        color: "#666",
    },
    summaryValue: {
        fontSize: 16,
        color: "#333",
        textAlign: "right",
        flex: 1,
        marginLeft: 16,
    },
    trackOrderContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    statusContainer: {
        alignItems: "center",
    },
    statusDot: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: "#ddd",
        marginBottom: 8,
    },
    activeDot: {
        backgroundColor: "#4CAF50",
    },
    statusLine: {
        width: 40,
        height: 2,
        backgroundColor: "#ddd",
        marginHorizontal: 8,
    },
    statusText: {
        fontSize: 12,
        color: "#666",
        textAlign: "center",
    },
    footer: {
        flexDirection: "row",
        backgroundColor: "#fff",
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: "#eee",
    },
    button: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 4,
        marginHorizontal: 8,
    },
    continueButton: {
        backgroundColor: "#4CAF50",
    },
    detailsButton: {
        backgroundColor: "#2196F3",
    },
    buttonText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },
});
