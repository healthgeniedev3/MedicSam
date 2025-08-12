# MedicSam App Architecture

## Overview

This document outlines the architecture of the MedicSam mobile application, a healthcare product delivery platform built with React Native and Expo.

## High-Level Architecture

```mermaid
graph TD
    A[App Root] --> B[Stack Navigator]
    B --> C[Onboarding Flow]
    B --> D[Auth Flow]
    B --> E[Tabs Navigator]
    E --> F[Home Tab]
    E --> G[Shop Tab]
    E --> H[Cart Tab]
    E --> I[Profile Tab]

    C --> C1[Onboarding Screen 1]
    C --> C2[Onboarding Screen 2]
    C --> C3[Onboarding Screen 3]

    D --> D1[Login Screen]
    D --> D2[Signup Screen]
    D --> D3[OTP Verification]

    F --> F1[Home Screen]
    F --> F2[Search Results]
    F --> F3[Product Detail]

    G --> G1[Shop Screen]
    G --> G2[Product Filter]
    G --> G3[Product List]

    H --> H1[Cart Screen]
    H --> H2[Checkout Flow]
    H --> H3[Order Confirmation]

    I --> I1[Profile Screen]
    I --> I2[Order History]
    I --> I3[User Settings]
```

## Component Structure

### 1. Navigation Structure

- Root Stack Navigator
    - Onboarding Stack
    - Authentication Stack
    - Main Tabs Navigator
        - Home Tab
        - Shop Tab
        - Cart Tab
        - Profile Tab

### 2. Data Flow

```mermaid
graph LR
    A[UI Components] --> B[Services Layer]
    B --> C[Data Layer]
    C --> D[File System Storage]
    B --> E[API Layer]
    E --> F[External Services]
```

## Key Features Breakdown

### Onboarding Flow

- 3-screen tutorial
- Skip functionality
- Automatic navigation to auth after completion

### Authentication System

- Phone number-based login/signup
- OTP verification
- Social login options (Google, Facebook)
- User session management

### Main Application Features

#### Home Screen

- Custom header with:
    - Profile icon (opens sidebar)
    - Logo
    - Cart icon
- Search bar
- Featured products
- Categories
- Promotional banners

#### Shop Screen

- Product listings
- Filtering options:
    - Category
    - Price range
    - Brand
    - Ratings
- Sorting options
- Pagination/Infinite scroll

#### Product Detail Screen

- Product images gallery
- Product name and description
- Price and discount information
- Add to cart functionality
- Quantity selector
- Product specifications
- Reviews and ratings

#### Cart System

- Add/remove items
- Quantity adjustment
- Price calculation
- Apply coupons
- Proceed to checkout

#### Checkout Flow

- Address selection
- Delivery options
- Payment methods
- Order summary
- Order confirmation

#### Profile Section

- User information
- Order history
- Saved addresses
- Settings
- Logout functionality

## Data Models

### User Model

```typescript
interface User {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    addresses: Address[];
    createdAt: string;
}
```

### Product Model

```typescript
interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    discountedPrice?: number;
    images: string[];
    category: string;
    brand: string;
    ratings: number;
    reviewCount: number;
    inStock: boolean;
    specifications: Record<string, string>;
}
```

### Cart Model

```typescript
interface CartItem {
    productId: string;
    quantity: number;
    selectedVariant?: string;
}

interface Cart {
    items: CartItem[];
    totalAmount: number;
    discount: number;
    couponCode?: string;
}
```

### Order Model

```typescript
interface OrderItem {
    productId: string;
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    userId: string;
    items: OrderItem[];
    totalAmount: number;
    status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
    shippingAddress: Address;
    paymentMethod: string;
    createdAt: string;
    updatedAt: string;
}
```

## Services Layer

### AuthService

- User authentication
- Session management
- OTP handling

### ProductService

- Product listing
- Product search
- Product filtering

### CartService

- Cart management
- Item operations

### OrderService

- Order creation
- Order tracking
- Order history

## State Management

- Context API for global state (user, cart)
- Local component state for UI interactions

## Styling

- NativeWind (Tailwind CSS for React Native)
- Responsive design principles
- Consistent color scheme and typography

## File Structure

```
app/
├── _layout.tsx
├── index.tsx
├── (onboarding)/
├── (tabs)/
├── auth/
├── shop/
├── product/
├── cart/
├── profile/
├── search/
components/
├── Header/
├── ProductCard/
├── CartItem/
├── Filter/
├── etc.
services/
├── api/
├── data/
data/
assets/
```
