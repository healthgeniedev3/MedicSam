import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { cssInterop } from "nativewind";
import React, { useEffect, useRef, useState } from "react";
import {
    Dimensions,
    FlatList,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import Header from "../../components/Header";
import ProductCard from "../../components/ProductCard";
import SearchBar from "../../components/SearchBar";
import Sidebar from "../../components/Sidebar";
import { categoryDataService } from "../../services/data/categoryDataService";
import { productDataService } from "../../services/data/productDataService";
import { Category, Product, User } from "../../types/index";

cssInterop(Image, { className: "style" });

const { width: screenWidth } = Dimensions.get("window");
const bannerWidth = screenWidth;

const mockUser: User = {
    id: "user_001",
    name: "John Doe",
    email: "john.doe@example.com",
    phoneNumber: "+91 9876543210",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
};

const bannerData = [
    { id: '1', image: 'https://picsum.photos/seed/medsam1/800/400' },
    { id: '2', image: 'https://picsum.photos/seed/medsam2/800/400' },
    { id: '3', image: 'https://picsum.photos/seed/medsam3/800/400' },
];

export default function HomePage() {
    const router = useRouter();
    const [isSidebarVisible, setIsSidebarVisible] = useState(false);
    const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
    const [dealsOfTheDay, setDealsOfTheDay] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    const bannerRef = useRef<FlatList>(null);
    const [activeBannerIndex, setActiveBannerIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveBannerIndex(prevIndex => {
                const nextIndex = prevIndex === bannerData.length - 1 ? 0 : prevIndex + 1;
                bannerRef.current?.scrollToIndex({ index: nextIndex, animated: true });
                return nextIndex;
            });
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [featured, deals, categoryList] = await Promise.all([
                productDataService.getFeaturedProducts(),
                productDataService.getDealsOfTheDay(),
                categoryDataService.getActiveCategories(),
            ]);
            setFeaturedProducts(featured);
            setDealsOfTheDay(deals);
            setCategories(categoryList);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleProductPress = (product: Product) => {
        router.push(`/product/${product.id.replace('prod_', '')}`);
    };

    const renderCategory = ({ item }: { item: Category }) => (
        <TouchableOpacity className="bg-white py-2 px-4 rounded-full mr-3 border border-gray-200">
            <Text className="text-sm text-gray-800">{item.name}</Text>
        </TouchableOpacity>
    );

    const renderProduct = ({ item }: { item: Product }) => (
        <ProductCard product={item} onPress={handleProductPress} onAddToCart={() => {}} />
    );

    const renderBanner = ({ item }: { item: { id: string; image: string } }) => (
        <View style={{ width: bannerWidth }} className="h-40">
            <View className="mx-4 h-full rounded-lg overflow-hidden">
                <Image
                    source={{ uri: item.image }}
                    className="w-full h-full"
                    contentFit="cover"
                />
            </View>
        </View>
    );

    return (
        <View className="flex-1 bg-gray-50">
            <Header userId={mockUser.id} onSidebarToggle={() => setIsSidebarVisible(true)} />

            <ScrollView className="flex-1">
                <View className="px-0">
                    <SearchBar onSearch={(q) => router.push(`/search?query=${q}`)} />
                </View>

                {/* Featured Banners */}
                <View className="mt-2">
                    <FlatList
                        ref={bannerRef}
                        data={bannerData}
                        renderItem={renderBanner}
                        keyExtractor={(item) => item.id}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        snapToInterval={bannerWidth}
                        decelerationRate="fast"
                        onMomentumScrollEnd={(event) => {
                            const index = Math.floor(event.nativeEvent.contentOffset.x / bannerWidth);
                            setActiveBannerIndex(index);
                        }}
                    />
                </View>

                {/* Categories */}
                <View className="px-4 my-4">
                    <Text className="text-xl font-bold text-gray-800 mb-3">Categories</Text>
                    <FlatList
                        data={categories}
                        renderItem={renderCategory}
                        keyExtractor={(item) => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    />
                </View>

                {/* Popular Products */}
                <View className="mb-4">
                    <Text className="text-xl font-bold text-gray-800 mb-3 px-4">Popular Products</Text>
                    {loading ? (
                        <Text className="text-center p-5 text-gray-500">Loading...</Text>
                    ) : (
                        <FlatList
                            data={featuredProducts}
                            renderItem={renderProduct}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 8 }}
                        />
                    )}
                </View>

                {/* Deals of the Day */}
                <View className="mb-4">
                    <Text className="text-xl font-bold text-gray-800 mb-3 px-4">Deals of the Day</Text>
                     {loading ? (
                        <Text className="text-center p-5 text-gray-500">Loading...</Text>
                    ) : (
                        <FlatList
                            data={dealsOfTheDay}
                            renderItem={renderProduct}
                            keyExtractor={(item) => item.id}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 8 }}
                        />
                    )}
                </View>
            </ScrollView>

            {/* Conditionally render the Sidebar */}
            {isSidebarVisible && <Sidebar isVisible={isSidebarVisible} onClose={() => setIsSidebarVisible(false)} user={mockUser} onLogout={() => {}} />}
        </View>
    );
}
