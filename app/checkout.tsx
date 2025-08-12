import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Header from "../components/Header";
import { addressDataService } from "../services/data/addressDataService";
import { cartDataService } from "../services/data/cartDataService";
import { orderDataService } from "../services/data/orderDataService";
import { Address, Cart } from "../types/index";

export default function CheckoutPage() {
    const router = useRouter();
    const [cart, setCart] = useState<Cart | null>(null);
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [selectedAddress, setSelectedAddress] = useState<Address | null>(
        null
    );
    const [paymentMethod, setPaymentMethod] = useState("Credit Card");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            // In a real app, you would get the user ID from context or authentication
            const userId = "user_001";

            const [cartData, addressData] = await Promise.all([
                cartDataService.getCartByUserId(userId),
                addressDataService.getAllAddressesByUserId(userId),
            ]);

            if (cartData) {
                setCart(cartData);
            }

            if (addressData.length > 0) {
                setAddresses(addressData);
                // Select the default address
                const defaultAddress =
                    addressData.find((addr) => addr.isDefault) ||
                    addressData[0];
                setSelectedAddress(defaultAddress);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handlePlaceOrder = async () => {
        if (!cart || !selectedAddress) {
            Alert.alert("Error", "Please select an address");
            return;
        }

        if (cart.totalItems === 0) {
            Alert.alert("Error", "Your cart is empty");
            return;
        }

        try {
            // Create order items from cart items
            const orderItems = cart.items.map((item) => ({
                id: `order_item_${Date.now()}_${item.productId}`,
                orderId: "",
                productId: item.productId,
                productName: `Product ${item.productId}`, // In a real app, you would get the actual product name
                productImage: "https://placehold.co/100x100",
                quantity: item.quantity,
                price: 299.0, // In a real app, you would get the actual product price
            }));

            // Create the order
            const order = await orderDataService.createOrder(
                "user_001",
                orderItems,
                selectedAddress,
                paymentMethod,
                cart.totalAmount,
                cart.subtotal,
                cart.discount,
                cart.tax,
                cart.shippingCharges,
                cart.couponCode,
                cart.couponDiscount
            );

            // Clear the cart
            await cartDataService.clearCart("user_001");

            // Navigate to order confirmation
            router.push({
                pathname: "/order-confirmation",
                params: { orderId: order.id },
            } as any);
        } catch (error) {
            console.error("Error placing order:", error);
            Alert.alert("Error", "Failed to place order");
        }
    };

    const renderAddress = (address: Address) => (
        <TouchableOpacity
            key={address.id}
            style={[
                styles.addressCard,
                selectedAddress?.id === address.id &&
                    styles.selectedAddressCard,
            ]}
            onPress={() => setSelectedAddress(address)}
        >
            <Text style={styles.addressName}>{address.name}</Text>
            <Text style={styles.addressText}>{address.addressLine1}</Text>
            {address.addressLine2 ? (
                <Text style={styles.addressText}>{address.addressLine2}</Text>
            ) : null}
            <Text style={styles.addressText}>
                {address.city}, {address.state} {address.zipCode}
            </Text>
            <Text style={styles.addressText}>Phone: {address.phone}</Text>
        </TouchableOpacity>
    );

    const renderPaymentMethod = (method: string) => (
        <TouchableOpacity
            key={method}
            style={[
                styles.paymentMethodCard,
                paymentMethod === method && styles.selectedPaymentMethodCard,
            ]}
            onPress={() => setPaymentMethod(method)}
        >
            <Text style={styles.paymentMethodText}>{method}</Text>
        </TouchableOpacity>
    );

    if (loading) {
        return (
            <View style={styles.container}>
                <Text style={styles.loadingText}>Loading checkout...</Text>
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
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📍 Delivery Address</Text>
                    {addresses.length === 0 ? (
                        <Text style={styles.emptyText}>No addresses found</Text>
                    ) : (
                        addresses.map(renderAddress)
                    )}
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => console.log("Add new address")}
                    >
                        <Text style={styles.addButtonText}>
                            + Add New Address
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📦 Delivery Option</Text>
                    <View style={styles.deliveryOption}>
                        <Text style={styles.deliveryText}>
                            Standard Delivery - Tomorrow
                        </Text>
                        <Text style={styles.deliveryPrice}>₹50.00</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>💳 Payment Method</Text>
                    {[
                        "Credit Card",
                        "Debit Card",
                        "Net Banking",
                        "Cash on Delivery",
                    ].map(renderPaymentMethod)}
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => console.log("Add new payment method")}
                    >
                        <Text style={styles.addButtonText}>
                            + Add New Payment Method
                        </Text>
                    </TouchableOpacity>
                </View>

                {cart && cart.items.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>
                            💰 Price Summary
                        </Text>
                        <View style={styles.priceRow}>
                            <Text style={styles.priceLabel}>Cart Value:</Text>
                            <Text style={styles.priceValue}>
                                ₹{cart.subtotal.toFixed(2)}
                            </Text>
                        </View>

                        <View style={styles.priceRow}>
                            <Text style={styles.priceLabel}>
                                Delivery Charges:
                            </Text>
                            <Text style={styles.priceValue}>
                                ₹{cart.shippingCharges.toFixed(2)}
                            </Text>
                        </View>

                        {cart.discount > 0 && (
                            <View style={styles.priceRow}>
                                <Text style={styles.priceLabel}>Discount:</Text>
                                <Text
                                    style={[
                                        styles.priceValue,
                                        styles.discountText,
                                    ]}
                                >
                                    -₹{cart.discount.toFixed(2)}
                                </Text>
                            </View>
                        )}

                        <View style={styles.divider} />

                        <View style={styles.priceRow}>
                            <Text style={styles.totalLabel}>Total Amount:</Text>
                            <Text style={styles.totalValue}>
                                ₹{cart.totalAmount.toFixed(2)}
                            </Text>
                        </View>
                    </View>
                )}
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.placeOrderButton}
                    onPress={handlePlaceOrder}
                >
                    <Text style={styles.placeOrderButtonText}>Place Order</Text>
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
    emptyText: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        padding: 20,
    },
    addressCard: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
    },
    selectedAddressCard: {
        borderColor: "#4CAF50",
        backgroundColor: "#E8F5E9",
    },
    addressName: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 4,
    },
    addressText: {
        fontSize: 14,
        color: "#666",
        marginBottom: 2,
    },
    addButton: {
        padding: 16,
        alignItems: "center",
    },
    addButtonText: {
        fontSize: 16,
        color: "#4CAF50",
        fontWeight: "bold",
    },
    deliveryOption: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
    },
    deliveryText: {
        fontSize: 16,
        color: "#333",
    },
    deliveryPrice: {
        fontSize: 16,
        color: "#333",
        fontWeight: "bold",
    },
    paymentMethodCard: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
    },
    selectedPaymentMethodCard: {
        borderColor: "#4CAF50",
        backgroundColor: "#E8F5E9",
    },
    paymentMethodText: {
        fontSize: 16,
        color: "#333",
    },
    priceRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    priceLabel: {
        fontSize: 16,
        color: "#333",
    },
    priceValue: {
        fontSize: 16,
        color: "#333",
    },
    discountText: {
        color: "#4CAF50",
    },
    divider: {
        height: 1,
        backgroundColor: "#eee",
        marginVertical: 8,
    },
    totalLabel: {
        fontSize: 18,
        color: "#333",
        fontWeight: "bold",
    },
    totalValue: {
        fontSize: 18,
        color: "#333",
        fontWeight: "bold",
    },
    footer: {
        backgroundColor: "#fff",
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: "#eee",
    },
    placeOrderButton: {
        backgroundColor: "#FF9500",
        paddingVertical: 16,
        borderRadius: 4,
    },
    placeOrderButtonText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },
});
