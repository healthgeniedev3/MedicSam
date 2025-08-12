import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AppProvider } from "../contexts/AppContext";
import "../global.css";

const ONBOARDING_KEY = "@onboarding_complete";
const AUTH_TOKEN_KEY = "@auth_token";

export default function RootLayout() {
    return (
        <AppProvider>
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen
                    name="(onboarding)"
                    options={{ gestureEnabled: false }}
                />
                <Stack.Screen name="auth" options={{ gestureEnabled: false }} />
                <Stack.Screen name="search" options={{ headerShown: false }} />
                <Stack.Screen name="shop" options={{ headerShown: false }} />
                <Stack.Screen
                    name="checkout"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="order-confirmation"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="order-details"
                    options={{ headerShown: false }}
                />
            </Stack>
            <StatusBar style="light" />
        </AppProvider>
    );
}
