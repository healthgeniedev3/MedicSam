import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Header from "../components/Header";
import { orderDataService } from "../services/data/orderDataService";
import { Order } from "../types/index";

export default function OrderDetailsPage() {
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
      const orderData = await orderDataService.getOrderById(orderId as string);
      if (orderData) {
        setOrder(orderData);
      }
    } catch (error) {
      console.error("Error fetching order:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTrackOrder = () => {
    router.push({
      pathname: "/order-tracking",
      params: { orderId: order?.id }
    } as any);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text>Loading order details...</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Order not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        userId="user_001"
        onSidebarToggle={() => router.push('/' as any)}
        showCartIcon={false}
      />

      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Order Details</Text>
          <Text style={styles.orderId}>Order ID: {order.orderNumber}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📦 Order Status</Text>
          <View style={styles.statusContainer}>
            <Text style={styles.statusText}>{order.status}</Text>
            <Text style={styles.statusDate}>
              {new Date(order.updatedAt).toLocaleDateString()}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.trackButton}
            onPress={handleTrackOrder}
          >
            <Text style={styles.trackButtonText}>Track Order</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Order Date:</Text>
            <Text style={styles.summaryValue}>
              {new Date(order.createdAt).toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Items:</Text>
            <Text style={styles.summaryValue}>{order.totalItems}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Amount:</Text>
            <Text style={styles.summaryValue}>₹{order.totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📍 Delivery Address</Text>
          <Text style={styles.addressText}>{order.shippingAddress.name}</Text>
          <Text style={styles.addressText}>{order.shippingAddress.addressLine1}</Text>
          {order.shippingAddress.addressLine2 ? (
            <Text style={styles.addressText}>{order.shippingAddress.addressLine2}</Text>
          ) : null}
          <Text style={styles.addressText}>
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
          </Text>
          <Text style={styles.addressText}>Phone: {order.shippingAddress.phone}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💳 Payment Method</Text>
          <Text style={styles.paymentText}>{order.paymentMethod}</Text>
          <Text style={[styles.paymentStatus,
            order.paymentStatus === "completed" ? styles.paymentSuccess :
            order.paymentStatus === "failed" ? styles.paymentFailed :
            styles.paymentPending]}>
            {order.paymentStatus}
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💰 Price Summary</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Cart Value:</Text>
            <Text style={styles.priceValue}>₹{order.subtotal.toFixed(2)}</Text>
          </View>
          <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Delivery Charges:</Text>
              <Text style={styles.priceValue}>₹{order.shippingCharges.toFixed(2)}</Text>
          </View>
          {order.discount > 0 && (
              <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Discount:</Text>
                  <Text style={[styles.priceValue, styles.discountText]}>-₹{order.discount.toFixed(2)}</Text>
              </View>
          )}
          <View style={styles.divider} />
          <View style={styles.priceRow}>
              <Text style={styles.totalLabel}>Total Amount:</Text>
              <Text style={styles.totalValue}>₹{order.totalAmount.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>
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
    orderId: {
        fontSize: 14,
        color: "#666",
        marginTop: 4,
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
    statusContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    statusText: {
        fontSize: 16,
        color: "#4CAF50",
        fontWeight: "bold",
        textTransform: 'capitalize',
    },
    statusDate: {
        fontSize: 14,
        color: "#666",
    },
    trackButton: {
        backgroundColor: "#2196F3",
        paddingVertical: 12,
        borderRadius: 4,
    },
    trackButtonText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },
    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: 16,
        color: "#666",
    },
    summaryValue: {
        fontSize: 16,
        color: "#333",
        fontWeight: "bold",
    },
    addressText: {
        fontSize: 16,
        color: "#333",
        marginBottom: 4,
    },
    paymentText: {
        fontSize: 16,
        color: "#333",
        marginBottom: 8,
    },
    paymentStatus: {
        fontSize: 16,
        fontWeight: "bold",
        textTransform: 'capitalize',
    },
    paymentSuccess: {
        color: "#4CAF50",
    },
    paymentFailed: {
        color: "#C62828",
    },
    paymentPending: {
        color: "#FF9500",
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
});
