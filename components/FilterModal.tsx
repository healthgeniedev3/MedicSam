import React, { useState } from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Category } from "../types/index";

interface FilterOptions {
    categoryIds: string[];
    minPrice: number;
    maxPrice: number;
    brandIds: string[];
    rating: number;
}

interface FilterModalProps {
    isVisible: boolean;
    onClose: () => void;
    onApply: (filters: FilterOptions) => void;
    categories: Category[];
    brands: string[];
    initialFilters?: FilterOptions;
}

const FilterModal: React.FC<FilterModalProps> = ({
    isVisible,
    onClose,
    onApply,
    categories,
    brands,
    initialFilters,
}) => {
    const [selectedCategories, setSelectedCategories] = useState<string[]>(
        initialFilters?.categoryIds || []
    );
    const [priceRange, setPriceRange] = useState<[number, number]>(
        initialFilters
            ? [initialFilters.minPrice, initialFilters.maxPrice]
            : [0, 5000]
    );
    const [selectedBrands, setSelectedBrands] = useState<string[]>(
        initialFilters?.brandIds || []
    );
    const [selectedRating, setSelectedRating] = useState<number>(
        initialFilters?.rating || 0
    );

    const toggleCategory = (categoryId: string) => {
        if (selectedCategories.includes(categoryId)) {
            setSelectedCategories(
                selectedCategories.filter((id) => id !== categoryId)
            );
        } else {
            setSelectedCategories([...selectedCategories, categoryId]);
        }
    };

    const toggleBrand = (brandId: string) => {
        if (selectedBrands.includes(brandId)) {
            setSelectedBrands(selectedBrands.filter((id) => id !== brandId));
        } else {
            setSelectedBrands([...selectedBrands, brandId]);
        }
    };

    const handleApply = () => {
        onApply({
            categoryIds: selectedCategories,
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
            brandIds: selectedBrands,
            rating: selectedRating,
        });
        onClose();
    };

    const handleReset = () => {
        setSelectedCategories([]);
        setPriceRange([0, 5000]);
        setSelectedBrands([]);
        setSelectedRating(0);
    };

    return (
        <Modal
            visible={isVisible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Filter</Text>
                        <TouchableOpacity
                            onPress={onClose}
                            style={styles.closeButton}
                        >
                            <Text style={styles.closeIcon}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.content}>
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Category</Text>
                            {categories.map((category) => (
                                <TouchableOpacity
                                    key={category.id}
                                    style={[
                                        styles.checkboxContainer,
                                        selectedCategories.includes(
                                            category.id
                                        ) && styles.checkboxSelected,
                                    ]}
                                    onPress={() => toggleCategory(category.id)}
                                >
                                    <Text style={styles.checkboxText}>
                                        {category.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Price Range</Text>
                            <View style={styles.priceRangeContainer}>
                                <Text style={styles.priceText}>
                                    ₹{priceRange[0]}
                                </Text>
                                <View style={styles.sliderTrack}>
                                    <View
                                        style={[
                                            styles.sliderFill,
                                            {
                                                width: `${((priceRange[1] - priceRange[0]) / 5000) * 100}%`,
                                            },
                                        ]}
                                    />
                                </View>
                                <Text style={styles.priceText}>
                                    ₹{priceRange[1]}
                                </Text>
                            </View>
                            {/* In a real app, you would add a slider component here */}
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Brand</Text>
                            {brands.map((brand) => (
                                <TouchableOpacity
                                    key={brand}
                                    style={[
                                        styles.checkboxContainer,
                                        selectedBrands.includes(brand) &&
                                            styles.checkboxSelected,
                                    ]}
                                    onPress={() => toggleBrand(brand)}
                                >
                                    <Text style={styles.checkboxText}>
                                        {brand}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Rating</Text>
                            {[4, 3, 2, 1].map((rating) => (
                                <TouchableOpacity
                                    key={rating}
                                    style={[
                                        styles.checkboxContainer,
                                        selectedRating === rating &&
                                            styles.checkboxSelected,
                                    ]}
                                    onPress={() => setSelectedRating(rating)}
                                >
                                    <Text style={styles.checkboxText}>
                                        ★ {rating} & above
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>

                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={styles.resetButton}
                            onPress={handleReset}
                        >
                            <Text style={styles.resetButtonText}>Reset</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.applyButton}
                            onPress={handleApply}
                        >
                            <Text style={styles.applyButtonText}>Apply</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "flex-end",
    },
    modal: {
        backgroundColor: "#fff",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        maxHeight: "80%",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#333",
    },
    closeButton: {
        padding: 8,
    },
    closeIcon: {
        fontSize: 24,
        color: "#333",
    },
    content: {
        padding: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 12,
    },
    checkboxContainer: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        marginBottom: 8,
    },
    checkboxSelected: {
        backgroundColor: "#E8F5E9",
        borderColor: "#4CAF50",
    },
    checkboxText: {
        fontSize: 16,
        color: "#333",
    },
    priceRangeContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    sliderTrack: {
        flex: 1,
        height: 4,
        backgroundColor: "#ddd",
        marginHorizontal: 16,
        borderRadius: 2,
    },
    sliderFill: {
        height: "100%",
        backgroundColor: "#4CAF50",
        borderRadius: 2,
    },
    priceText: {
        fontSize: 16,
        color: "#333",
        minWidth: 60,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: "#eee",
    },
    resetButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        marginRight: 8,
    },
    resetButtonText: {
        fontSize: 16,
        color: "#333",
        fontWeight: "bold",
        textAlign: "center",
    },
    applyButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 24,
        backgroundColor: "#4CAF50",
        borderRadius: 8,
        marginLeft: 8,
    },
    applyButtonText: {
        fontSize: 16,
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },
});

export default FilterModal;
