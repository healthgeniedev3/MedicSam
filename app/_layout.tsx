import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../global.css";

const ONBOARDING_KEY = "@onboarding_complete";
const AUTH_TOKEN_KEY = "@auth_token";

export default function RootLayout() {
	return (
		<>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="index" />
				<Stack.Screen name="(tabs)" />
				<Stack.Screen
					name="(onboarding)"
					options={{ gestureEnabled: false }}
				/>
				<Stack.Screen name="auth" options={{ gestureEnabled: false }} />
			</Stack>
			<StatusBar style="light" />
		</>
	);
}
