import React, { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Category } from "../types/index";

interface FilterOptions {
    categories: string[];
    minPrice: number;
    maxPrice: number;
    brands: string[];
    minRating: number;
}

interface FilterComponentProps {
    categories: Category[];
    onFilterChange: (filters: FilterOptions) => void;
    initialFilters?: FilterOptions;
}

const FilterComponent: React.FC<FilterComponentProps> = ({
    categories,
    onFilterChange,
    initialFilters,
}) => {
    const [selectedCategories, setSelectedCategories] = useState<string[]>(
        initialFilters?.categories || []
    );
    const [priceRange, setPriceRange] = useState<[number, number]>(
        initialFilters
            ? [initialFilters.minPrice, initialFilters.maxPrice]
            : [0, 5000]
    );
    const [selectedBrands, setSelectedBrands] = useState<string[]>(
        initialFilters?.brands || []
    );
    const [minRating, setMinRating] = useState<number>(
        initialFilters?.minRating || 0
    );

    // Available brands from products data
    const availableBrands = [
        "Crocin",
        "HealthVit",
        "Dettol",
        "Himalaya",
        "Accu-Chek",
        "Dabur",
        "Moov",
        "Tata 1mg",
    ];

    useEffect(() => {
        // Notify parent component of filter changes
        onFilterChange({
            categories: selectedCategories,
            minPrice: priceRange[0],
            maxPrice: priceRange[1],
            brands: selectedBrands,
            minRating: minRating,
        });
    }, [selectedCategories, priceRange, selectedBrands, minRating]);

    const toggleCategory = (categoryId: string) => {
        if (selectedCategories.includes(categoryId)) {
            setSelectedCategories(
                selectedCategories.filter((id) => id !== categoryId)
            );
        } else {
            setSelectedCategories([...selectedCategories, categoryId]);
        }
    };

    const toggleBrand = (brand: string) => {
        if (selectedBrands.includes(brand)) {
            setSelectedBrands(selectedBrands.filter((b) => b !== brand));
        } else {
            setSelectedBrands([...selectedBrands, brand]);
        }
    };

    const handleRatingChange = (rating: number) => {
        setMinRating(rating);
    };

    const resetFilters = () => {
        setSelectedCategories([]);
        setPriceRange([0, 5000]);
        setSelectedBrands([]);
        setMinRating(0);
    };

    return (
        <ScrollView style={styles.container}>
            {/* Category Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.sectionTitle}>Categories</Text>
                {categories.map((category) => (
                    <TouchableOpacity
                        key={category.id}
                        style={styles.checkboxContainer}
                        onPress={() => toggleCategory(category.id)}
                    >
                        <Text style={styles.checkboxLabel}>
                            {category.name}
                        </Text>
                        <View
                            style={[
                                styles.checkbox,
                                selectedCategories.includes(category.id) &&
                                    styles.checkboxSelected,
                            ]}
                        />
                    </TouchableOpacity>
                ))}
            </View>

            {/* Price Range Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.sectionTitle}>Price Range</Text>
                <View style={styles.priceRangeContainer}>
                    <Text style={styles.priceLabel}>₹{priceRange[0]}</Text>
                    <View style={styles.sliderTrack}>
                        <View
                            style={[
                                styles.sliderFill,
                                {
                                    left: `${(priceRange[0] / 5000) * 100}%`,
                                    width: `${((priceRange[1] - priceRange[0]) / 5000) * 100}%`,
                                },
                            ]}
                        />
                    </View>
                    <Text style={styles.priceLabel}>₹{priceRange[1]}</Text>
                </View>
                {/* In a real app, you would add a slider component here */}
                <View style={styles.priceInputs}>
                    <View style={styles.priceInputContainer}>
                        <Text style={styles.priceInputLabel}>Min</Text>
                        <Text style={styles.priceInputValue}>
                            ₹{priceRange[0]}
                        </Text>
                    </View>
                    <View style={styles.priceInputContainer}>
                        <Text style={styles.priceInputLabel}>Max</Text>
                        <Text style={styles.priceInputValue}>
                            ₹{priceRange[1]}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Brand Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.sectionTitle}>Brands</Text>
                {availableBrands.map((brand) => (
                    <TouchableOpacity
                        key={brand}
                        style={styles.checkboxContainer}
                        onPress={() => toggleBrand(brand)}
                    >
                        <Text style={styles.checkboxLabel}>{brand}</Text>
                        <View
                            style={[
                                styles.checkbox,
                                selectedBrands.includes(brand) &&
                                    styles.checkboxSelected,
                            ]}
                        />
                    </TouchableOpacity>
                ))}
            </View>

            {/* Rating Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.sectionTitle}>Minimum Rating</Text>
                {[4, 3, 2, 1].map((rating) => (
                    <TouchableOpacity
                        key={rating}
                        style={styles.ratingContainer}
                        onPress={() => handleRatingChange(rating)}
                    >
                        <Text style={styles.ratingLabel}>
                            ★ {rating} & above
                        </Text>
                        <View
                            style={[
                                styles.checkbox,
                                minRating === rating && styles.checkboxSelected,
                            ]}
                        />
                    </TouchableOpacity>
                ))}
            </View>

            {/* Reset Button */}
            <TouchableOpacity style={styles.resetButton} onPress={resetFilters}>
                <Text style={styles.resetButtonText}>Reset Filters</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    filterSection: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 12,
    },
    checkboxContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    checkboxLabel: {
        fontSize: 16,
        color: "#333",
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: "#ddd",
    },
    checkboxSelected: {
        backgroundColor: "#4CAF50",
        borderColor: "#4CAF50",
    },
    priceRangeContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 16,
    },
    priceLabel: {
        fontSize: 14,
        color: "#666",
        minWidth: 50,
    },
    sliderTrack: {
        flex: 1,
        height: 4,
        backgroundColor: "#ddd",
        marginHorizontal: 16,
        borderRadius: 2,
        position: "relative",
    },
    sliderFill: {
        height: "100%",
        backgroundColor: "#4CAF50",
        borderRadius: 2,
        position: "absolute",
    },
    priceInputs: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    priceInputContainer: {
        alignItems: "center",
    },
    priceInputLabel: {
        fontSize: 14,
        color: "#666",
        marginBottom: 4,
    },
    priceInputValue: {
        fontSize: 16,
        color: "#333",
        fontWeight: "bold",
    },
    ratingContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    ratingLabel: {
        fontSize: 16,
        color: "#333",
    },
    resetButton: {
        backgroundColor: "#f5f5f5",
        padding: 16,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 16,
    },
    resetButtonText: {
        fontSize: 16,
        color: "#333",
        fontWeight: "bold",
    },
});

export default FilterComponent;
