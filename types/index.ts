// User Types
export interface User {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    avatar?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Address {
    id: string;
    userId: string;
    name: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    zipCode: string;
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
}

// Product Types
export interface Product {
    id: string;
    name: string;
    description: string;
    shortDescription?: string;
    brand: string;
    category: string;
    subCategory?: string;
    price: number;
    discountedPrice?: number;
    discountPercentage?: number;
    images: string[]; // URLs to product images
    thumbnail: string; // URL to thumbnail image
    inStock: boolean;
    stockQuantity: number;
    rating: number; // Average rating (0-5)
    reviewCount: number;
    specifications: Record<string, string>; // Key-value pairs for product specs
    tags: string[]; // For search and filtering
    createdAt: string;
    updatedAt: string;
}

export interface ProductReview {
    id: string;
    productId: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    rating: number; // 1-5
    title: string;
    comment: string;
    helpfulCount: number;
    verifiedPurchase: boolean;
    createdAt: string;
    updatedAt: string;
}

// Cart Types
export interface CartItem {
    id: string; // Unique ID for cart item
    productId: string;
    quantity: number;
    selectedVariant?: string; // For products with variants
    addedAt: string;
}

export interface Cart {
    id: string;
    userId: string;
    items: CartItem[];
    totalItems: number;
    subtotal: number;
    discount: number;
    couponCode?: string;
    couponDiscount?: number;
    tax: number;
    shippingCharges: number;
    totalAmount: number;
    createdAt: string;
    updatedAt: string;
}

// Order Types
export interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    productName: string;
    productImage: string;
    quantity: number;
    price: number; // Price at the time of order
    variant?: string;
}

export interface Order {
    id: string;
    userId: string;
    orderNumber: string; // Human-readable order number
    items: OrderItem[];
    totalItems: number;
    subtotal: number;
    discount: number;
    couponCode?: string;
    couponDiscount?: number;
    tax: number;
    shippingCharges: number;
    totalAmount: number;
    paymentMethod: string; // e.g., "Credit Card", "Cash on Delivery"
    paymentStatus: "pending" | "completed" | "failed" | "refunded";
    status:
        | "pending"
        | "confirmed"
        | "shipped"
        | "out-for-delivery"
        | "delivered"
        | "cancelled"
        | "returned";
    shippingAddress: Address;
    billingAddress?: Address;
    notes?: string;
    estimatedDeliveryDate?: string;
    actualDeliveryDate?: string;
    createdAt: string;
    updatedAt: string;
}

export interface OrderStatusTimeline {
    id: string;
    orderId: string;
    status: Order["status"];
    description: string;
    timestamp: string;
}

// Category Types
export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    parentId?: string; // For subcategories
    sortOrder: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

// Coupon Types
export interface Coupon {
    id: string;
    code: string;
    description: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    minimumOrderAmount?: number;
    maximumDiscountAmount?: number; // Total usage limit
    usageLimit?: number;
    usageCount: number; // How many times it has been used
    isActive: boolean;
    applicableCategories?: string[]; // If applicable to specific categories
    createdAt: string;
    updatedAt: string;
}

// Wishlist Types
export interface WishlistItem {
    id: string;
    userId: string;
    productId: string;
    addedAt: string;
}

export interface Wishlist {
    id: string;
    userId: string;
    items: WishlistItem[];
    createdAt: string;
    updatedAt: string;
}
