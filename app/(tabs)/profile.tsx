import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { User } from "../../types/index";

// Mock user data for now
const mockUser: User = {
    id: "user_001",
    name: "John Doe",
    email: "john.doe@example.com",
    phoneNumber: "+91 9876543210",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
};

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<User>(mockUser);

    const handleNavigation = (path: string) => {
        router.push(path as any);
    };

    const handleLogout = () => {
        Alert.alert("Logout", "Are you sure you want to logout?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Logout",
                style: "destructive",
                onPress: () => {
                    // Handle logout logic here
                    console.log("User logged out");
                    router.replace("/auth/login");
                },
            },
        ]);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
                <TouchableOpacity
                    onPress={() => console.log("Settings pressed")}
                >
                    <Text style={styles.settingsIcon}>⚙</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.profileSection}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarPlaceholder}>👤</Text>
                </View>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
                <Text style={styles.userPhone}>{user.phoneNumber}</Text>
            </View>

            <View style={styles.menuSection}>
                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => console.log("My Orders pressed")}
                >
                    <Text style={styles.menuItemText}>📋 My Orders</Text>
                    <Text style={styles.arrowIcon}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => console.log("Saved Addresses pressed")}
                >
                    <Text style={styles.menuItemText}>📍 Saved Addresses</Text>
                    <Text style={styles.arrowIcon}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => console.log("Wishlist pressed")}
                >
                    <Text style={styles.menuItemText}>❤ Wishlist</Text>
                    <Text style={styles.arrowIcon}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => console.log("Settings pressed")}
                >
                    <Text style={styles.menuItemText}>⚙ Settings</Text>
                    <Text style={styles.arrowIcon}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => console.log("Help & Support pressed")}
                >
                    <Text style={styles.menuItemText}>❓ Help & Support</Text>
                    <Text style={styles.arrowIcon}>›</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.menuItem, styles.logoutItem]}
                    onPress={handleLogout}
                >
                    <Text style={styles.logoutText}>🚪 Logout</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        backgroundColor: "#4CAF50",
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#fff",
    },
    settingsIcon: {
        fontSize: 24,
        color: "#fff",
    },
    profileSection: {
        alignItems: "center",
        padding: 24,
        backgroundColor: "#fff",
        marginBottom: 16,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#e0e0e0",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    avatarPlaceholder: {
        fontSize: 40,
    },
    userName: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 8,
    },
    userEmail: {
        fontSize: 16,
        color: "#666",
        marginBottom: 4,
    },
    userPhone: {
        fontSize: 16,
        color: "#666",
    },
    menuSection: {
        backgroundColor: "#fff",
    },
    menuItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    menuItemText: {
        fontSize: 16,
        color: "#333",
    },
    arrowIcon: {
        fontSize: 20,
        color: "#999",
    },
    logoutItem: {
        borderBottomWidth: 0,
    },
    logoutText: {
        fontSize: 16,
        color: "#FF5722",
        fontWeight: "bold",
    },
});
