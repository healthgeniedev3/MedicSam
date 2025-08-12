import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import FilterModal from "../components/FilterModal";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { useAppContext } from "../contexts/AppContext";
import { categoryDataService } from "../services/data/categoryDataService";
import { productDataService } from "../services/data/productDataService";
import { Category, Product } from "../types/index";

export default function ShopPage() {
    const router = useRouter();
    const { user, cart, refreshCart } = useAppContext();
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filters, setFilters] = useState({
        categories: [] as string[],
        minPrice: 0,
        maxPrice: 5000,
        brands: [] as string[],
        minRating: 0,
    });

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        // Apply filters when they change
        applyFilters();
    }, [filters]);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);
            const [categoryList] = await Promise.all([
                categoryDataService.getActiveCategories(),
            ]);

            setCategories(categoryList);
        } catch (error) {
            console.error("Error fetching data:", error);
            setError("Failed to load categories");
            Alert.alert("Error", "Failed to load categories");
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = async () => {
        try {
            setLoading(true);
            setError(null);
            const filteredProducts = await productDataService.filterProducts({
                categories:
                    filters.categories.length > 0
                        ? filters.categories
                        : undefined,
                minPrice: filters.minPrice,
                maxPrice: filters.maxPrice,
                brands: filters.brands.length > 0 ? filters.brands : undefined,
                minRating:
                    filters.minRating > 0 ? filters.minRating : undefined,
            });

            setProducts(filteredProducts);
        } catch (error) {
            console.error("Error applying filters:", error);
            setError("Failed to filter products");
            Alert.alert("Error", "Failed to filter products");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (query: string) => {
        if (query.trim()) {
            router.push({
                pathname: "/search",
                params: { query },
            } as any);
        }
    };

    const handleFilterPress = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterApply = (newFilters: any) => {
        // Apply filters to the product list
        setFilters({
            categories: newFilters.categoryIds || [],
            minPrice: newFilters.minPrice || 0,
            maxPrice: newFilters.maxPrice || 5000,
            brands: newFilters.brandIds || [],
            minRating: newFilters.rating || 0,
        });
        setIsFilterModalVisible(false);
    };

    const handleProductPress = (product: Product) => {
        router.push({
            pathname: "/product/[id]",
            params: { id: product.id },
        } as any);
    };

    const handleAddToCart = async (product: Product) => {
        if (!user) {
            Alert.alert("Error", "Please log in to add items to cart");
            return;
        }

        try {
            // Add to cart logic here
            console.log("Added to cart:", product.name);
            // Refresh cart to update the count
            await refreshCart();
        } catch (error) {
            console.error("Error adding to cart:", error);
            Alert.alert("Error", "Failed to add item to cart");
        }
    };

    const renderProduct = ({ item }: { item: Product }) => (
        <ProductCard
            product={item}
            onPress={handleProductPress}
            onAddToCart={handleAddToCart}
        />
    );

    if (loading && products.length === 0) {
        return (
            <View style={styles.container}>
                <Header
                    userId={user?.id || "user_001"}
                    onSidebarToggle={() => console.log("Sidebar toggle")}
                    showCartIcon={true}
                    cartCount={cart?.totalItems || 0}
                />

                <SearchBar
                    onSearch={handleSearch}
                    placeholder="Search for medicines, health products..."
                />

                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Loading products...</Text>
                </View>
            </View>
        );
    }

    if (error && products.length === 0) {
        return (
            <View style={styles.container}>
                <Header
                    userId={user?.id || "user_001"}
                    onSidebarToggle={() => console.log("Sidebar toggle")}
                    showCartIcon={true}
                    cartCount={cart?.totalItems || 0}
                />

                <SearchBar
                    onSearch={handleSearch}
                    placeholder="Search for medicines, health products..."
                />

                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={fetchData}
                    >
                        <Text style={styles.retryButtonText}>Retry</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Header
                userId={user?.id || "user_001"}
                onSidebarToggle={() => console.log("Sidebar toggle")}
                showCartIcon={true}
                cartCount={cart?.totalItems || 0}
            />

            <SearchBar
                onSearch={handleSearch}
                placeholder="Search for medicines, health products..."
            />

            <View style={styles.resultsHeader}>
                <Text style={styles.resultsText}>
                    All Products ({products.length})
                </Text>
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleFilterPress}
                    >
                        <Text style={styles.actionText}>Filter</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => console.log("Sort pressed")}
                    >
                        <Text style={styles.actionText}>Sort</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {loading && products.length > 0 ? (
                <View style={styles.loadingOverlay}>
                    <Text style={styles.loadingText}>Updating...</Text>
                </View>
            ) : null}

            {error && products.length > 0 ? (
                <View style={styles.errorBanner}>
                    <Text style={styles.errorBannerText}>{error}</Text>
                </View>
            ) : null}

            {products.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No products available</Text>
                    <Text style={styles.emptySubtext}>
                        Please check back later
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={products}
                    renderItem={renderProduct}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.productList}
                />
            )}

            <FilterModal
                isVisible={isFilterModalVisible}
                onClose={() => setIsFilterModalVisible(false)}
                onApply={handleFilterApply}
                categories={categories}
                brands={[
                    "Crocin",
                    "HealthVit",
                    "Dettol",
                    "Himalaya",
                    "Accu-Chek",
                    "Dabur",
                    "Moov",
                    "Tata 1mg",
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: {
        fontSize: 16,
        color: "#666",
    },
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    errorText: {
        fontSize: 16,
        color: "#FF5722",
        textAlign: "center",
        marginBottom: 20,
    },
    retryButton: {
        backgroundColor: "#4CAF50",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 4,
    },
    retryButtonText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
    },
    resultsHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    resultsText: {
        fontSize: 16,
        color: "#333",
    },
    actions: {
        flexDirection: "row",
    },
    actionButton: {
        marginLeft: 16,
    },
    actionText: {
        fontSize: 16,
        color: "#4CAF50",
    },
    loadingOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
    },
    errorBanner: {
        backgroundColor: "#ffebee",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#ffcdd2",
    },
    errorBannerText: {
        color: "#c62828",
        textAlign: "center",
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 40,
    },
    emptyText: {
        fontSize: 20,
        color: "#333",
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 16,
        color: "#666",
    },
    productList: {
        padding: 8,
    },
});
