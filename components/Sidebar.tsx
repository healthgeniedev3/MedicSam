import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Pressable, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { User } from "../types/index";

// Create an animated version of Pressable for the overlay
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface SidebarProps {
    isVisible: boolean;
    onClose: () => void;
    user: User | null;
    onLogout: () => void;
}

interface MenuItemProps {
    icon: string;
    text: string;
    onPress: () => void;
    textClassName?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ isVisible, onClose, user, onLogout }) => {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const translateX = useSharedValue(-500); // Start off-screen to the left

    useEffect(() => {
        translateX.value = withTiming(isVisible ? 0 : -500, { duration: 300 });
    }, [isVisible]);

    const animatedSidebarStyle = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: translateX.value }],
        };
    });

    const animatedOverlayStyle = useAnimatedStyle(() => {
        return {
            opacity: withTiming(isVisible ? 1 : 0, { duration: 300 }),
            // Make overlay unpressable when hidden
            display: isVisible ? 'flex' : 'none',
        };
    });

    const handleNavigation = (path: string) => {
        onClose(); // Close sidebar first
        setTimeout(() => router.push(path as any), 300); // Navigate after animation
    };

    return (
        <View style={{ zIndex: 50 }} className="absolute inset-0">
            {/* Overlay */}
            <AnimatedPressable
                onPress={onClose}
                style={animatedOverlayStyle}
                className="absolute inset-0 bg-black/50"
            />
            {/* Sidebar Container */}
            <Animated.View
                style={[{ paddingTop: insets.top, paddingBottom: insets.bottom }, animatedSidebarStyle]}
                className="absolute top-0 bottom-0 left-0 w-[80%] max-w-[320px] bg-white shadow-2xl"
            >
                {/* Header */}
                <View className="flex-row justify-between items-center p-4 border-b border-gray-200">
                    <Text className="text-2xl font-bold text-primary-dark">MedicSam</Text>
                    <TouchableOpacity onPress={onClose} className="p-2">
                        <Text className="text-2xl text-gray-500">✕</Text>
                    </TouchableOpacity>
                </View>
                {/* Content */}
                <ScrollView className="flex-1">
                    {user ? (
                        <View className="p-4 border-b border-gray-200">
                            <Text className="text-lg font-bold text-gray-800">{user.name}</Text>
                            <Text className="text-sm text-gray-500 mt-1">{user.email}</Text>
                        </View>
                    ) : (
                        <View className="p-4 border-b border-gray-200">
                            <Text className="text-md text-gray-600">Guest User</Text>
                        </View>
                    )}
                    {/* Navigation Links */}
                    <View className="py-2">
                        <MenuItem icon="🏠" text="Home" onPress={() => handleNavigation("/(tabs)")} />
                        <MenuItem icon="🛍" text="Shop" onPress={() => handleNavigation("/shop")} />
                        <MenuItem icon="🛒" text="Cart" onPress={() => handleNavigation("/cart")} />
                        <MenuItem icon="📋" text="Order History" onPress={() => handleNavigation("/order-details")} />
                        <MenuItem icon="⚙" text="Profile" onPress={() => handleNavigation("/profile")} />
                    </View>
                </ScrollView>
                {/* Footer / Logout */}
                <View className="p-4 border-t border-gray-200">
                    {user ? (
                        <MenuItem icon="🚪" text="Logout" textClassName="text-red-500 font-bold" onPress={onLogout} />
                    ) : (
                        <MenuItem icon="🔑" text="Login / Sign Up" textClassName="text-primary font-bold" onPress={() => handleNavigation("/auth/login")} />
                    )}
                </View>
            </Animated.View>
        </View>
    );
};

const MenuItem: React.FC<MenuItemProps> = ({ icon, text, onPress, textClassName = "text-gray-800" }) => (
    <TouchableOpacity onPress={onPress} className="flex-row items-center px-4 py-3 active:bg-gray-100">
        <Text className="text-xl mr-4">{icon}</Text>
        <Text className={`text-lg ${textClassName}`}>{text}</Text>
    </TouchableOpacity>
);

export default Sidebar;
