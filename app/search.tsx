import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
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
import { categoryDataService } from "../services/data/categoryDataService";
import { productDataService } from "../services/data/productDataService";
import { Category, Product } from "../types/index";

export default function SearchResultsPage() {
    const router = useRouter();
    const { query } = useLocalSearchParams();
    const [searchQuery, setSearchQuery] = useState<string>(
        (query as string) || ""
    );
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [searchQuery]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [productsList, categoryList] = await Promise.all([
                productDataService.searchProducts(searchQuery),
                categoryDataService.getActiveCategories(),
            ]);

            setProducts(productsList);
            setCategories(categoryList);
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (query: string) => {
        setSearchQuery(query);
    };

    const handleFilterPress = () => {
        setIsFilterModalVisible(true);
    };

    const handleFilterApply = (filters: any) => {
        // Apply filters to the product list
        console.log("Filters applied:", filters);
        setIsFilterModalVisible(false);
    };

    const handleProductPress = (product: Product) => {
        router.push({
            pathname: "/product",
            params: { id: product.id },
        } as any);
    };

    const handleAddToCart = (product: Product) => {
        // Handle add to cart logic here
        console.log("Added to cart:", product.name);
    };

    const renderProduct = ({ item }: { item: Product }) => (
        <ProductCard
            product={item}
            onPress={handleProductPress}
            onAddToCart={handleAddToCart}
        />
    );

    return (
        <View style={styles.container}>
            <Header
                userId="user_001"
                onSidebarToggle={() => console.log("Sidebar toggle")}
                showCartIcon={false}
            />

            <SearchBar
                onSearch={handleSearch}
                placeholder="Search for medicines, health products..."
                initialValue={searchQuery}
            />

            <View style={styles.resultsHeader}>
                <Text style={styles.resultsText}>
                    {products.length} results for "{searchQuery}"
                </Text>
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => setSearchQuery("")}
                    >
                        <Text style={styles.actionText}>✕ Clear</Text>
                    </TouchableOpacity>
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

            {loading ? (
                <Text style={styles.loadingText}>Loading...</Text>
            ) : products.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No products found</Text>
                    <Text style={styles.emptySubtext}>
                        Try searching for something else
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
    loadingText: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        padding: 20,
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
