import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import Header from "../../components/Header";
import { useAppContext } from "../../contexts/AppContext";
import { cartDataService } from "../../services/data/cartDataService";
import { productDataService } from "../../services/data/productDataService";
import { CartItem, Product } from "../../types/index";

export default function CartPage() {
    const router = useRouter();
    const { user, cart, setCart, refreshCart, loading: contextLoading } = useAppContext();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!contextLoading) {
            fetchProducts();
        }
    }, [contextLoading, cart]);

    const fetchProducts = async () => {
        if (cart && cart.items.length > 0) {
            try {
                setLoading(true);
                const productIds = cart.items.map(item => item.productId);
                const productPromises = productIds.map(id => productDataService.getProductById(id));
                const productResults = await Promise.all(productPromises);
                setProducts(productResults.filter(p => p !== null) as Product[]);
            } catch (error) {
                console.error("Error fetching cart products:", error);
                Alert.alert("Error", "Failed to load product details for your cart.");
            } finally {
                setLoading(false);
            }
        } else {
            setLoading(false);
        }
    };


    const handleIncrement = async (productId: string) => {
        if (!user) return;
        const item = cart?.items.find(i => i.productId === productId);
        if (item) {
            try {
                const updatedCart = await cartDataService.updateItemQuantity(user.id, productId, item.quantity + 1);
                setCart(updatedCart);
            } catch (error) {
                console.error("Error updating quantity:", error);
                Alert.alert("Error", "Failed to update quantity");
            }
        }
    };

    const handleDecrement = async (productId: string) => {
        if (!user) return;
        const item = cart?.items.find(i => i.productId === productId);
        if (item && item.quantity > 1) {
            try {
                const updatedCart = await cartDataService.updateItemQuantity(user.id, productId, item.quantity - 1);
                setCart(updatedCart);
            } catch (error) {
                console.error("Error updating quantity:", error);
                Alert.alert("Error", "Failed to update quantity");
            }
        } else if (item && item.quantity === 1) {
            handleRemove(productId);
        }
    };

    const handleRemove = async (productId: string) => {
        if (!user) return;
        try {
            const updatedCart = await cartDataService.removeItemFromCart(user.id, productId);
            setCart(updatedCart);
        } catch (error) {
            console.error("Error removing item:", error);
            Alert.alert("Error", "Failed to remove item");
        }
    };

    const handleCheckout = () => {
        if (cart && cart.totalItems > 0) {
            router.push("/checkout" as any);
        } else {
            Alert.alert("Empty Cart", "Your cart is empty");
        }
    };

    const renderCartItem = (item: CartItem) => {
        const product = products.find((p) => p.id === item.productId);

        if (!product) {
            return (
                <View style={styles.cartItem} key={item.id}>
                    <Text>Loading product...</Text>
                </View>
            );
        }

        return (
            <View style={styles.cartItem} key={item.id}>
                <Image source={{ uri: product.thumbnail }} style={styles.productImage} />
                <View style={styles.productInfo}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <Text style={styles.productPrice}>
                        ₹{product.discountedPrice?.toFixed(2) || product.price.toFixed(2)}
                    </Text>
                </View>

                <View style={styles.quantityContainer}>
                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => handleDecrement(item.productId)}
                    >
                        <Text style={styles.quantityButtonText}>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantityText}>{item.quantity}</Text>

                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={() => handleIncrement(item.productId)}
                    >
                        <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemove(item.productId)}
                >
                    <Text style={styles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
            </View>
        );
    };

    if (loading || contextLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#4CAF50" />
                <Text>Loading cart...</Text>
            </View>
        );
    }

    if (!user) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>
                    Please log in to view your cart
                </Text>
                <TouchableOpacity
                    style={styles.continueShoppingButton}
                    onPress={() => router.push("/auth/login" as any)}
                >
                    <Text style={styles.continueShoppingText}>Login</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Header
                userId={user.id}
                onSidebarToggle={() => router.push("/" as any)}
                showCartIcon={false}
            />

            <ScrollView style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>
                        Cart ({cart?.totalItems || 0} items)
                    </Text>
                </View>

                {cart?.items.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Your cart is empty</Text>
                        <Text style={styles.emptySubtext}>
                            Add some products to your cart
                        </Text>
                        <TouchableOpacity
                            style={styles.continueShoppingButton}
                            onPress={() => router.push("/shop" as any)}
                        >
                            <Text style={styles.continueShoppingText}>
                                Continue Shopping
                            </Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <>
                        <View style={styles.cartItemsContainer}>
                            {cart?.items.map(renderCartItem)}
                        </View>

                        {cart && (
                            <View style={styles.priceSummary}>
                                <View style={styles.priceRow}>
                                    <Text style={styles.priceLabel}>
                                        Cart Value:
                                    </Text>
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
                                        <Text style={styles.priceLabel}>
                                            Discount:
                                        </Text>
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
                                    <Text style={styles.totalLabel}>
                                        Total Amount:
                                    </Text>
                                    <Text style={styles.totalValue}>
                                        ₹{cart.totalAmount.toFixed(2)}
                                    </Text>
                                </View>
                            </View>
                        )}
                    </>
                )}
            </ScrollView>

            {cart && cart.items.length > 0 && (
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.checkoutButton}
                        onPress={handleCheckout}
                    >
                        <Text style={styles.checkoutButtonText}>
                            Proceed to Buy
                        </Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    content: {
        flex: 1,
    },
    errorText: {
        fontSize: 16,
        color: "#FF5722",
        textAlign: "center",
        padding: 20,
    },
    header: {
        backgroundColor: "#fff",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#333",
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 40,
        marginTop: 50,
    },
    emptyText: {
        fontSize: 20,
        color: "#333",
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 16,
        color: "#666",
        marginBottom: 24,
    },
    continueShoppingButton: {
        backgroundColor: "#4CAF50",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 4,
    },
    continueShoppingText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
    },
    cartItemsContainer: {
        backgroundColor: "#fff",
        margin: 16,
        borderRadius: 8,
        paddingHorizontal: 16,
    },
    cartItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    productImage: {
        width: 60,
        height: 60,
        borderRadius: 4,
        marginRight: 12,
    },
    productInfo: {
        flex: 1,
    },
    productName: {
        fontSize: 16,
        color: "#333",
        marginBottom: 4,
    },
    productPrice: {
        fontSize: 14,
        color: "#333",
        fontWeight: "bold",
    },
    quantityContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
    },
    quantityButton: {
        width: 30,
        height: 30,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ddd",
        backgroundColor: "#f5f5f5",
        borderRadius: 15,
    },
    quantityButtonText: {
        fontSize: 18,
        color: "#333",
    },
    quantityText: {
        fontSize: 16,
        color: "#333",
        marginHorizontal: 12,
        minWidth: 20,
        textAlign: "center",
    },
    removeButton: {
        padding: 8,
    },
    removeButtonText: {
        fontSize: 14,
        color: "#FF5722",
    },
    priceSummary: {
        backgroundColor: "#fff",
        margin: 16,
        borderRadius: 8,
        padding: 16,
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
    checkoutButton: {
        backgroundColor: "#FF9500",
        paddingVertical: 16,
        borderRadius: 4,
    },
    checkoutButtonText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },
});
