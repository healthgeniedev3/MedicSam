# MedicSam App Data Models

## 1. User Model

```typescript
interface User {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    avatar?: string;
    createdAt: string;
    updatedAt: string;
}

interface Address {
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
```

## 2. Product Model

```typescript
interface Product {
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

interface ProductReview {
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
```

## 3. Cart Model

```typescript
interface CartItem {
    id: string; // Unique ID for cart item
    productId: string;
    quantity: number;
    selectedVariant?: string; // For products with variants
    addedAt: string;
}

interface Cart {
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
```

## 4. Order Model

```typescript
interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    productName: string;
    productImage: string;
    quantity: number;
    price: number; // Price at the time of order
    variant?: string;
}

interface Order {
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

interface OrderStatusTimeline {
    id: string;
    orderId: string;
    status: Order["status"];
    description: string;
    timestamp: string;
}
```

## 5. Category Model

```typescript
interface Category {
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
```

## 6. Coupon Model

```typescript
interface Coupon {
    id: string;
    code: string;
    description: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    minimumOrderAmount?: number;
    maximumDiscountAmount?: number;
    validFrom: string;
    validUntil: string;
    usageLimit?: number; // Total usage limit
    usageCount: number; // How many times it has been used
    isActive: boolean;
    applicableCategories?: string[]; // If applicable to specific categories
    createdAt: string;
    updatedAt: string;
}
```

## 7. Wishlist Model

```typescript
interface WishlistItem {
    id: string;
    userId: string;
    productId: string;
    addedAt: string;
}

interface Wishlist {
    id: string;
    userId: string;
    items: WishlistItem[];
    createdAt: string;
    updatedAt: string;
}
```

## Data Relationships

### User Relationships

- A User has many Addresses
- A User has one Cart
- A User has many Orders
- A User has one Wishlist
- A User can write many ProductReviews

### Product Relationships

- A Product belongs to one Category
- A Product can have many ProductReviews
- A Product can be in many Carts (through CartItem)
- A Product can be in many Orders (through OrderItem)

### Order Relationships

- An Order belongs to one User
- An Order has one Shipping Address
- An Order can have one Billing Address
- An Order has many OrderItems
- An Order has many OrderStatusTimeline entries

### Cart Relationships

- A Cart belongs to one User
- A Cart has many CartItems

## Data Storage Strategy

### Local Storage (using Expo FileSystem)

1. Users - Store in users.json (already implemented)
2. Addresses - Store in addresses.json
3. Cart - Store in cart.json
4. Wishlist - Store in wishlist.json
5. Orders - Store in orders.json
6. Categories - Store in categories.json
7. Products - Store in products.json
8. Reviews - Store in reviews.json
9. Coupons - Store in coupons.json

### Data Service Structure

```
services/
├── data/
│   ├── userDataService.ts
│   ├── productDataService.ts
│   ├── cartDataService.ts
│   ├── orderDataService.ts
│   ├── addressDataService.ts
│   ├── wishlistDataService.ts
│   └── couponDataService.ts
└── api/
    ├── authService.ts (already implemented)
    ├── productService.ts
    ├── orderService.ts
    └── userService.ts
```

## Sample Data Structures

### Sample Product Data

```json
{
    "id": "prod_001",
    "name": "Paracetamol 650mg",
    "description": "Paracetamol is used to treat pain and fever. It works by blocking the release of certain chemical messengers in the brain that are responsible for pain and fever.",
    "brand": "Crocin",
    "category": "Pain Relief",
    "price": 399.0,
    "discountedPrice": 299.0,
    "discountPercentage": 25,
    "images": [
        "https://example.com/images/paracetamol_1.jpg",
        "https://example.com/images/paracetamol_2.jpg"
    ],
    "thumbnail": "https://example.com/images/paracetamol_thumb.jpg",
    "inStock": true,
    "stockQuantity": 100,
    "rating": 4.2,
    "reviewCount": 1234,
    "specifications": {
        "Pack Size": "10 tablets",
        "Salt": "Paracetamol 650mg",
        "Manufacturer": "Glenmark Pharmaceuticals",
        "Storage": "Store in a cool dry place"
    },
    "tags": ["fever", "pain", "headache", "generic"],
    "createdAt": "2023-01-15T10:00:00Z",
    "updatedAt": "2023-08-10T14:30:00Z"
}
```

### Sample Cart Data

```json
{
    "id": "cart_001",
    "userId": "user_001",
    "items": [
        {
            "id": "cart_item_001",
            "productId": "prod_001",
            "quantity": 2,
            "addedAt": "2023-08-12T10:00:00Z"
        }
    ],
    "totalItems": 2,
    "subtotal": 598.0,
    "discount": 0,
    "tax": 107.64,
    "shippingCharges": 50.0,
    "totalAmount": 755.64,
    "createdAt": "2023-08-12T09:30:00Z",
    "updatedAt": "2023-08-12T10:00:00Z"
}
```

### Sample Order Data

```json
{
    "id": "order_001",
    "userId": "user_001",
    "orderNumber": "ORD-2023-001234",
    "items": [
        {
            "id": "order_item_001",
            "orderId": "order_001",
            "productId": "prod_001",
            "productName": "Paracetamol 650mg",
            "productImage": "https://example.com/images/paracetamol_thumb.jpg",
            "quantity": 2,
            "price": 299.0
        }
    ],
    "totalItems": 2,
    "subtotal": 598.0,
    "discount": 0,
    "tax": 107.64,
    "shippingCharges": 50.0,
    "totalAmount": 755.64,
    "paymentMethod": "Credit Card",
    "paymentStatus": "completed",
    "status": "confirmed",
    "shippingAddress": {
        "id": "addr_001",
        "userId": "user_001",
        "name": "John Doe",
        "phone": "+91 9876543210",
        "addressLine1": "123 Main Street",
        "addressLine2": "Apartment 4B",
        "city": "New York",
        "state": "NY",
        "zipCode": "10001",
        "isDefault": true,
        "createdAt": "2023-01-15T10:00:00Z",
        "updatedAt": "2023-08-10T14:30:00Z"
    },
    "notes": "Please deliver after 6 PM",
    "estimatedDeliveryDate": "2023-08-14T00:00:00Z",
    "createdAt": "2023-08-12T10:30:00Z",
    "updatedAt": "2023-08-12T11:00:00Z"
}
```
