import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { cssInterop } from "nativewind";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    FlatList,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import Header from "../../components/Header";
import ProductCard from "../../components/ProductCard";
import { useAppContext } from "../../contexts/AppContext";
import { productDataService } from "../../services/data/productDataService";
import { Product } from "../../types/index";


cssInterop(Image, { className: "style" });

const { width: screenWidth } = Dimensions.get("window");

export default function ProductDetailPage() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const { user } = useAppContext();

    const [product, setProduct] = useState<Product | null>(null);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchProduct();
        }
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const productData = await productDataService.getProductById(id as string);

            if (productData) {
                setProduct(productData);
                const related = await productDataService.getDealsOfTheDay(); // Fetch some products for "related"
                setRelatedProducts(related.filter((p) => p.id !== productData.id).slice(0, 4));
            }
        } catch (err) {
            console.error("Error fetching product:", err);
            Alert.alert("Error", "Failed to load product details");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#0f62fe" />
            </View>
        );
    }

    if (!product) {
        return (
            <View className="flex-1 justify-center items-center p-5">
                <Text className="text-lg text-red-500">Product not found</Text>
                 <TouchableOpacity
                    className="mt-4 bg-primary rounded px-6 py-3"
                    onPress={() => router.back()}
                >
                    <Text className="text-white font-bold">Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const renderImage = ({ item }: { item: string }) => (
        <View style={{ width: screenWidth }} className="h-80 items-center justify-center bg-white">
            <Image source={{ uri: item }} className="w-full h-full" contentFit="contain" />
        </View>
    );

    return (
        <View className="flex-1 bg-gray-100">
            <Header userId={user?.id || 'guest'} onSidebarToggle={() => router.back()} />
            <ScrollView>
                {/* Image Carousel */}
                <View className="h-80">
                    <FlatList
                        data={product.images}
                        renderItem={renderImage}
                        keyExtractor={(item, index) => index.toString()}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                    />
                </View>

                {/* Product Info */}
                <View className="bg-white p-4">
                    <Text className="text-2xl font-bold text-gray-800">{product.name}</Text>
                    <Text className="text-sm text-gray-500 mt-1">{product.brand}</Text>

                    <View className="flex-row items-center mt-2">
                        <Text className="text-2xl font-bold text-gray-900 mr-2">₹{product.discountedPrice?.toFixed(2)}</Text>
                        <Text className="text-md text-gray-400 line-through">₹{product.price.toFixed(2)}</Text>
                    </View>
                     <Text className="text-sm text-primary font-bold mt-1">{product.discountPercentage}% off</Text>
                </View>

                {/* Description */}
                 <View className="bg-white p-4 mt-2">
                    <Text className="text-lg font-bold text-gray-800 mb-2">Description</Text>
                    <Text className="text-base text-gray-600">{product.description}</Text>
                </View>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                     <View className="my-4">
                        <Text className="text-xl font-bold text-gray-800 mb-3 px-4">You Might Also Like</Text>
                        <FlatList
                            data={relatedProducts}
                            renderItem={({ item }) => <ProductCard product={item} onPress={(p) => router.setParams({ id: p.id.replace("prod_", "") })} onAddToCart={() => {}} />}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 8 }}
                        />
                    </View>
                )}
            </ScrollView>

             {/* Action Bar */}
            <View className="flex-row p-2 bg-white border-t border-gray-200">
                <TouchableOpacity className="flex-1 bg-gray-200 justify-center items-center rounded-lg mr-2 py-3">
                    <Text className="text-primary font-bold text-lg">Add to Cart</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 bg-primary justify-center items-center rounded-lg ml-2 py-3">
                    <Text className="text-white font-bold text-lg">Buy Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}