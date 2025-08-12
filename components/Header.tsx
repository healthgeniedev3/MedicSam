import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
    userId: string;
    onSidebarToggle: () => void;
    showCartIcon?: boolean;
    cartCount?: number;
}

const Header: React.FC<HeaderProps> = ({
    userId,
    onSidebarToggle,
    showCartIcon = true,
    cartCount,
}) => {
    const [cartItemCount, setCartItemCount] = useState(0);
    const router = useRouter();

    useEffect(() => {
        if (cartCount !== undefined) {
            setCartItemCount(cartCount);
        } else if (showCartIcon && userId) {
            // In a real app, you might fetch this or get it from a global state
        }
    }, [userId, showCartIcon, cartCount]);

    const handleCartPress = () => {
        router.push("/cart");
    };

    return (
        <SafeAreaView className="bg-primary-dark shadow-lg mb-3">
            <View className="flex-row justify-between items-center px-4 py-3">
                <TouchableOpacity onPress={onSidebarToggle} className="p-2">
                    <Text className="text-2xl text-white">☰</Text>
                </TouchableOpacity>

                <View className="flex-1 items-center">
                    <Text className="text-xl font-bold text-white">MedicSam</Text>
                </View>

                {showCartIcon && (
                    <TouchableOpacity onPress={handleCartPress} className="p-2 relative">
                        <Text className="text-2xl text-white">🛒</Text>
                        {cartItemCount > 0 && (
                            <View className="absolute top-0 right-0 bg-red-500 rounded-full w-5 h-5 justify-center items-center">
                                <Text className="text-white text-xs font-bold">
                                    {cartItemCount}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>
                )}
                {!showCartIcon && <View className="w-10" />}
            </View>
        </SafeAreaView>
    );
};

export default Header;
