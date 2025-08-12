import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Product } from "../types/index";

interface ProductCardProps {
    product: Product;
    onPress: (product: Product) => void;
    onAddToCart?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
    product,
    onPress,
    onAddToCart,
}) => {
    const handleAddToCart = () => {
        if (onAddToCart) {
            onAddToCart(product);
        }
    };

    return (
        <TouchableOpacity
            className="bg-white rounded-lg m-2 shadow-md w-40"
            onPress={() => onPress(product)}
        >
            <View className="h-32 rounded-t-lg overflow-hidden">
                <Image
                    source={{ uri: product.thumbnail }}
                    className="w-full h-full"
                    resizeMode="cover"
                />
            </View>

            <View className="p-2">
                <Text className="text-sm font-bold text-gray-800 mb-1" numberOfLines={2}>
                    {product.name}
                </Text>

                <View className="flex-row items-center mb-1">
                    <Text className="text-xs text-yellow-500 mr-1">★ {product.rating}</Text>
                    <Text className="text-xs text-gray-500">
                        ({product.reviewCount})
                    </Text>
                </View>

                <View className="flex-row items-center flex-wrap mb-2">
                    {product.discountedPrice ? (
                        <>
                            <Text className="text-base font-bold text-gray-800 mr-1">
                                ₹{product.discountedPrice.toFixed(2)}
                            </Text>
                            <Text className="text-xs text-gray-400 line-through mr-1">
                                ₹{product.price.toFixed(2)}
                            </Text>
                            <Text className="text-xs text-primary font-bold">
                                {product.discountPercentage}% off
                            </Text>
                        </>
                    ) : (
                        <Text className="text-base font-bold text-gray-800">
                            ₹{product.price.toFixed(2)}
                        </Text>
                    )}
                </View>

                {onAddToCart && (
                    <TouchableOpacity
                        className="bg-primary rounded py-1 px-2 self-start"
                        onPress={handleAddToCart}
                    >
                        <Text className="text-white text-xs font-bold">Add to Cart</Text>
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    );
};

export default ProductCard;
